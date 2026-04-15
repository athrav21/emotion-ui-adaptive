from flask import Flask, request, jsonify
from flask_cors import CORS
from deepface import DeepFace
import tempfile

app = Flask(__name__)
CORS(app)

@app.route('/detect', methods=['POST'])
def detect_emotion():
    if 'image' not in request.files:
        return jsonify({"error": "No image"}), 400

    file = request.files['image']

    # Save image temporarily
    temp_file = tempfile.NamedTemporaryFile(delete=False, suffix=".jpg")
    file.save(temp_file.name)

    try:
        result = DeepFace.analyze(
            img_path=temp_file.name,
            actions=['emotion'],
            enforce_detection=False
        )

        emotions = result[0]['emotion']
        print("All emotions:", emotions)
        emotion = max(emotions, key=emotions.get)

    except Exception as e:
        print("Error:", e)
        emotion = "neutral"

    return jsonify({"emotion": emotion})

if __name__ == '__main__':
    app.run(host="0.0.0.0", port=5000, debug=True)