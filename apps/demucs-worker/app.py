from flask import Flask, flash, request, redirect, url_for
from werkzeug.utils import secure_filename
import os
import demucs.separate
app = Flask(__name__)
UPLOAD_FOLDER = '/app/uploads/'

# Large enough, but not relevant here since the file is small
app.config['MAX_CONTENT_LENGTH'] = 150 * 1024 * 1024  # 150 MB
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
ALLOWED_EXTENSIONS = {'m4a', 'pdf', 'png', 'jpg', 'jpeg', 'gif'}

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS



def separate_audio_withdemucs(filename):
    demucs.separate.main(["--mp3", "--two-stems", "vocals", "-n", "mdx_extra", filename])


@app.route('/separate-audio', methods=['POST'])
def separate_audio():
    if request.method == 'POST':
        if 'file' not in request.files:
            return 'mo file'
        file = request.files['file']
        print(file.filename)
        if file.filename == '':
            return 'no file'
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            file.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
            separate_audio_withdemucs(UPLOAD_FOLDER + filename)
            return 'file saved'


@app.route('/test', methods=['POST'])
def test():
    print("✅ /test called")
    return "test", 200


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=False, use_reloader=False)
