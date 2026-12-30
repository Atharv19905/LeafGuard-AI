from pathlib import Path

from app.predictor import predict_image

# Select a test image
image_path = Path(
    "data/raw/Tomato___Septoria_leaf_spot/"
    "ea4c1935-bc73-4e5f-9f31-eb9f7a22fbd4___JR_Sept.L.S 2537.JPG"
)

# Read image as bytes
image_bytes = image_path.read_bytes()

# Run prediction
result = predict_image(image_bytes)

print("Prediction:", result)