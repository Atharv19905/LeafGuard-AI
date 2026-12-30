# LeafGuard AI – Tomato Leaf Disease Detection

LeafGuard AI is a deep learning-based web application that identifies tomato leaf diseases from uploaded leaf images. It uses **MobileNetV2** with transfer learning and fine-tuning to classify images into 10 categories.

The application provides a **React frontend** for image uploads and prediction results, a **FastAPI REST API** for model inference, and **Docker-based containerization** for a reproducible deployment environment.

## Features

- Tomato leaf disease classification across 10 categories.
- MobileNetV2-based deep learning model.
- Transfer learning followed by fine-tuning.
- Interactive React frontend for image uploads and predictions.
- FastAPI REST API for model inference.
- Prediction confidence displayed as a percentage.
- Input validation and API error handling.
- Automated API tests using Pytest.
- Docker and Docker Compose support.

## Dataset

The dataset contains 14,529 tomato leaf images belonging to 10 classes:

- Bacterial Spot
- Early Blight
- Late Blight
- Leaf Mold
- Septoria Leaf Spot
- Spider Mites
- Target Spot
- Tomato Yellow Leaf Curl Virus
- Tomato Mosaic Virus
- Healthy

The dataset was divided into three subsets using stratified splitting:

| Dataset | Percentage |
|---|---:|
| Training | 70% |
| Validation | 15% |
| Testing | 15% |

## Model and Performance

**Architecture:** MobileNetV2 with ImageNet pretrained weights.

**Approach:** Transfer learning followed by fine-tuning.

**Input image size:** 224 × 224 × 3

**Number of classes:** 10

### Test Results

| Metric | Score |
|---|---:|
| Test Accuracy | 95.69% |
| Macro F1-score | 94.15% |
| Weighted F1-score | 95.61% |

The model achieved strong overall classification performance. Early Blight remained a relatively challenging class due to visual similarities with other tomato leaf diseases.

## Technology Stack

| Component | Technologies |
|---|---|
| Deep Learning | TensorFlow, Keras, MobileNetV2 |
| Backend | Python, FastAPI |
| Frontend | React, Vite, Tailwind CSS |
| API Testing | Pytest, FastAPI TestClient |
| Containerization | Docker, Docker Compose |
| Image Processing | Pillow |

## Application Architecture

The application follows a frontend-backend architecture:

1. The user uploads a tomato leaf image through the React frontend.
2. The frontend sends the image to the FastAPI prediction endpoint.
3. The backend validates the uploaded image and preprocesses it.
4. The MobileNetV2 model generates class probabilities.
5. The predicted disease and confidence score are returned to the frontend.
6. The frontend displays the prediction result.

## API Documentation

The application provides REST API endpoints through FastAPI.

### Available Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/predict` | Predict tomato leaf disease |

### Prediction Endpoint

**Endpoint:** `POST /predict`

**Input:** An image uploaded using multipart/form-data.

**Supported formats:** JPEG and PNG.

**Maximum file size:** 5 MiB.

**Successful Response:**

```json
{
  "disease": "Tomato___Septoria_leaf_spot",
  "confidence": 97.45
}
```

The confidence value represents the model's predicted probability for the selected class, expressed as a percentage. It should not be interpreted as a guarantee that the prediction is correct.

### Error Handling

| Status Code | Description |
|---|---|
| 400 | Invalid, empty or unsupported image |
| 413 | Uploaded file exceeds the size limit |
| 500 | Internal prediction error |

### Interactive API Documentation

Once the application is running, access Swagger UI at:

`http://localhost:8000/docs`

## Docker Deployment

The project uses Docker Compose to run the frontend and backend services together.

### Start the Application

From the project root directory:

```bash
docker compose up --build -d
```

### Verify Running Containers

```bash
docker compose ps
```

### Access the Application

| Component | URL |
|---|---|
| React Frontend | http://localhost:3000 |
| FastAPI Backend | http://localhost:8000 |
| Swagger API Documentation | http://localhost:8000/docs |

### View Container Logs

```bash
docker compose logs -f
```

View backend logs only:

```bash
docker compose logs -f backend
```

### Stop the Application

```bash
docker compose down
```

## Testing

Automated API tests are implemented using Pytest and FastAPI's TestClient.

### Install Development Dependencies

```bash
pip install -r requirements-dev.txt
```

### Execute Test Suite

```bash
pytest -v
```

### Test Coverage

The test suite covers:

- API health check.
- Unsupported file formats.
- Empty image uploads.
- Corrupted image uploads.
- Valid image predictions.
- Internal prediction errors.
- Oversized image uploads.

**Test Results:** All 7 API tests are passing.

## Project Repository

GitHub: https://github.com/Atharv19905/LeafGuard-AI

## Future Improvements

- Expand the dataset with additional leaf conditions and real-world images.
- Improve classification performance for visually similar disease classes.
- Evaluate model performance on images captured in different environmental conditions.
- Deploy the application to a cloud platform for public access.