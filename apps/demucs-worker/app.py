from flask import Flask, request, jsonify

app = Flask(__name__)

# Large enough, but not relevant here since the file is small
app.config['MAX_CONTENT_LENGTH'] = 150 * 1024 * 1024  # 150 MB

@app.route('/separate-audio', methods=['POST'])
def separate_audio():
    if 'file' not in request.files:
        print("❌ No file in request.files")
        return jsonify({"error": "No file part"}), 400

    file = request.files['file']

    if file.filename == '':
        print("❌ Empty filename")
        return jsonify({"error": "Empty filename"}), 400

    # 👇 THIS is what we want to validate
    print(f"✅ Received file: {file.filename}")

    return jsonify({
        "ok": True,
        "filename": file.filename,
        "content_type": file.content_type
    }), 200


@app.route('/test', methods=['POST'])
def test():
    print("✅ /test called")
    return "test", 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=False, use_reloader=False)
