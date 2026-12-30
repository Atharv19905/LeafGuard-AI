from pathlib import Path

import numpy as np
import tensorflow as tf

# Project paths
BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "models" / "mobilenetv2_finetuned_best.keras"

# Image configuration
IMG_SIZE = (224, 224)

# Class labels (must match training label order)
CLASS_NAMES = [
    "Tomato___Bacterial_spot",
    "Tomato___Early_blight",
    "Tomato___Late_blight",
    "Tomato___Leaf_Mold",
    "Tomato___Septoria_leaf_spot",
    "Tomato___Spider_mites Two-spotted_spider_mite",
    "Tomato___Target_Spot",
    "Tomato___Tomato_Yellow_Leaf_Curl_Virus",
    "Tomato___Tomato_mosaic_virus",
    "Tomato___healthy",
]

# Load model once when the module is imported
model = tf.keras.models.load_model(MODEL_PATH)


def predict_image(image_bytes: bytes):
    try:
        image = tf.io.decode_image(
            image_bytes,
            channels=3,
            expand_animations=False
        )
        image = tf.image.resize(image, IMG_SIZE)
    except (tf.errors.InvalidArgumentError, ValueError) as e:
        raise ValueError("Invalid or corrupted image file.") from e

    image = tf.keras.applications.mobilenet_v2.preprocess_input(image)
    image = tf.expand_dims(image, axis=0)

    predictions = model.predict(image, verbose=0)

    predicted_index = int(np.argmax(predictions[0]))
    confidence = float(predictions[0][predicted_index])

    return {
        "disease": CLASS_NAMES[predicted_index],
        "confidence": round(confidence * 100, 2)
    }