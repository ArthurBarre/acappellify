from flask import Flask, request, send_file, jsonify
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

    # 1) Save input file
    file_path = track_dir / filename
    file.save(file_path)

    # 2) Run demucs
    separate_audio_withdemucs(file_path)

    # 3) Locate demucs output
    demucs_out = track_dir / DEMUCS_MODEL /  file_path.stem
    vocals_src = demucs_out / "vocals.mp3"
    inst_src = demucs_out / "no_vocals.mp3"

    if not vocals_src.exists() or not inst_src.exists():
        return {"error": "demucs output missing"}, 500

    # 4) Create clean result folder
    result_dir = track_dir / "result"
    result_dir.mkdir(exist_ok=True)

    vocals_dst = result_dir / "vocals.mp3"
    inst_dst = result_dir / "instrumental.mp3"

    shutil.move(vocals_src, vocals_dst)
    shutil.move(inst_src, inst_dst)

    # 5) Zip only final files
    zip_path = track_dir / f"{track_id}.zip"
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
        z.write(vocals_dst, arcname="vocals.mp3")
        z.write(inst_dst, arcname="instrumental.mp3")
    print(jsonify({
        "status": "processing_done",
        "track_id": track_id,
        "retrieve_url": f"/retrieve/{track_id}"
    }))
    return jsonify({
        "status": "processing_done",
        "track_id": track_id,
    }), 200


@app.route("/retrieve/<track_id>", methods=["GET"])
def retrieve(track_id):
    track_dir = Path(app.config["UPLOAD_FOLDER"]) / track_id
    zip_path = track_dir / f"{track_id}.zip"

    if not zip_path.exists():
        return {"error": "file not found"}, 404

    return send_file(
        zip_path,
        as_attachment=True,
        download_name=f"{track_id}.zip",
        mimetype="application/zip"
    )


@app.route("/test", methods=["POST"])
def test():
    return "test", 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=False, use_reloader=False)
