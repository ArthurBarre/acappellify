from flask import Flask, request, send_file, jsonify, abort
from pathlib import Path
from werkzeug.utils import secure_filename
import demucs.separate
import uuid
import zipfile
import shutil

app = Flask(__name__)

UPLOAD_FOLDER = "/app/uploads/"
ALLOWED_EXTENSIONS = {"m4a", "mp3", "wav", "flac"}

DEMUCS_MODEL="htdemucs"

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = 150 * 1024 * 1024  # 150 MB


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


def separate_audio_withdemucs(file_path: Path):
    output_dir = file_path.parent

    demucs.separate.main([
        "--mp3",
        "--two-stems", "vocals",
        "-n", DEMUCS_MODEL,
        "-o", str(output_dir),
        str(file_path)
    ])


@app.route("/separate-audio", methods=["POST"])
def separate_audio():
    """Upload audio file and get track_id immediately"""
    if "file" not in request.files:
        return {"error": "no file"}, 400

    file = request.files["file"]
    if file.filename == "":
        return {"error": "empty filename"}, 400

    if not allowed_file(file.filename):
        return {"error": "file type not allowed"}, 400

    track_id = str(uuid.uuid4())
    filename = secure_filename(file.filename)

    upload_root = Path(app.config["UPLOAD_FOLDER"])
    track_dir = upload_root / track_id
    track_dir.mkdir(parents=True, exist_ok=True)

    # Save input file
    file_path = track_dir / filename
    file.save(file_path)

    return jsonify({
        "track_id": track_id,
    }), 200


@app.route("/process/<track_id>", methods=["POST"])
def process_audio(track_id: str):
    """Process audio separation for a given track_id"""
    track_dir = Path(app.config["UPLOAD_FOLDER"]) / track_id

    if not track_dir.exists():
        abort(404, description="track not found")

    # Check if already processed
    result_dir = track_dir / "result"
    vocals_dst = result_dir / "vocals.mp3"
    inst_dst = result_dir / "instrumental.mp3"
    zip_path = track_dir / f"{track_id}.zip"

    if vocals_dst.exists() and inst_dst.exists() and zip_path.exists():
        # Already processed, return immediately
        return jsonify({
            "status": "processing_done",
            "track_id": track_id,
            "message": "already processed"
        }), 200

    # Find the uploaded audio file
    audio_files = list(track_dir.glob("*.*"))
    audio_files = [f for f in audio_files if f.suffix[1:] in ALLOWED_EXTENSIONS]

    if not audio_files:
        abort(404, description="no audio file found")

    file_path = audio_files[0]

    # Run demucs
    separate_audio_withdemucs(file_path)

    # Locate demucs output
    demucs_out = track_dir / DEMUCS_MODEL / file_path.stem
    vocals_src = demucs_out / "vocals.mp3"
    inst_src = demucs_out / "no_vocals.mp3"

    if not vocals_src.exists() or not inst_src.exists():
        return {"error": "demucs output missing"}, 500

    # Create clean result folder
    result_dir.mkdir(exist_ok=True)

    shutil.move(vocals_src, vocals_dst)
    shutil.move(inst_src, inst_dst)

    # Zip only final files
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
        z.write(vocals_dst, arcname="vocals.mp3")
        z.write(inst_dst, arcname="instrumental.mp3")

    return jsonify({
        "status": "processing_done",
        "track_id": track_id,
    }), 200


@app.route("/status/<track_id>", methods=["GET"])
def get_status(track_id: str):
    """Check processing status for a track"""
    track_dir = Path(app.config["UPLOAD_FOLDER"]) / track_id

    if not track_dir.exists():
        abort(404, description="track not found")
    mp3_files = list(track_dir.glob("*.mp3"))

    if not mp3_files:
        abort(404, description="original mp3 not found")

    original_mp3 = mp3_files[0]      
    original_name = f"{original_mp3.stem}"  # babilone_nepal.zip
  
    result_dir = track_dir / "result"
    vocals_file = result_dir / "vocals.mp3"
    inst_file = result_dir / "instrumental.mp3"

    if vocals_file.exists() and inst_file.exists():
        return jsonify({
            "status": "completed",
            "track_id": track_id,
            "original_name": original_name

        }), 200
    else:
        return jsonify({
            "status": "pending",
            "track_id": track_id,
        }), 200


@app.route("/download/<track_id>", methods=["GET"])
def download(track_id: str):
    track_dir = Path(app.config["UPLOAD_FOLDER"]) / track_id
    zip_path = track_dir / f"{track_id}.zip"

    if not track_dir.exists() or not zip_path.exists():
        abort(404, description="file not found")

    mp3_files = list(track_dir.glob("*.mp3"))

    if not mp3_files:
        abort(404, description="original mp3 not found")

    original_mp3 = mp3_files[0]          # ex: babilone_nepal.mp3
    download_name = f"{original_mp3.stem}.zip"  # babilone_nepal.zip

    return send_file(
        zip_path,
        as_attachment=True,
        download_name=download_name,
        mimetype="application/zip"
    )

@app.route("/audio/<track_id>/vocals", methods=["GET"])
def get_vocals(track_id: str):
    track_dir = Path(app.config["UPLOAD_FOLDER"]) / track_id / "result"
    file_path = track_dir / "vocals.mp3"
    if not file_path.exists():
        abort(404, description="file not found")

    return send_file(
        file_path,
        mimetype="audio/mpeg",
        as_attachment=False,
        conditional=True,
    )

@app.route("/audio/<track_id>/instrumental", methods=["GET"])
def get_instrumental(track_id: str):
    track_dir = Path(app.config["UPLOAD_FOLDER"]) / track_id / "result"
    file_path = track_dir / "instrumental.mp3"
    if not file_path.exists():
        abort(404, description="file not found")

    return send_file(
        file_path,
        mimetype="audio/mpeg",
        as_attachment=False,
        conditional=True,
    )


@app.route("/audio/<track_id>", methods=["GET"])
def get_original_audio(track_id: str):
    track_dir = Path(app.config["UPLOAD_FOLDER"]) / track_id

    if not track_dir.exists():
        abort(404, description="track not found")

    mp3_files = list(track_dir.glob("*.mp3"))

    if not mp3_files:
        abort(404, description="no mp3 found at track root")

    file_path = mp3_files[0] 

    return send_file(
        file_path,
        mimetype="audio/mpeg",
        as_attachment=False,
        conditional=True,
    )


@app.route("/test", methods=["POST"])
def test():
    return "test", 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=False, use_reloader=False)
