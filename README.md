# Tomato Leaf Disease Classification

A deep learning-based image classification application that identifies tomato leaf diseases using **MobileNetV2** and serves predictions through a **FastAPI REST API**.

The project uses transfer learning and fine-tuning to classify tomato leaf images into 10 categories, including nine disease classes and healthy leaves.

The trained model is packaged using Docker to provide a reproducible deployment environment.


## Dataset

The dataset contains tomato leaf images belonging to 10 classes:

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

The model achieved strong overall classification performance, although Early Blight remained a relatively challenging class due to visual similarities with other tomato leaf diseases.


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

The confidence value represents the model's predicted probability for the selected class, expressed as a percentage.

### Error Handling

| Status Code | Description |
|---|---|
| 400 | Invalid, empty or unsupported image |
| 413 | Uploaded file exceeds the size limit |
| 500 | Internal prediction error |

### Interactive API Documentation

Once the application is running, access the Swagger UI at:

`http://localhost:8000/docs`


## Docker Deployment

The application is containerized using Docker to ensure a consistent runtime environment.

### Build Docker Image

```bash
docker build -t tomato-disease-api:v3 .
```

### Run Container

```bash
docker run -d -p 8000:8000 --name tomato-api-v3 tomato-disease-api:v3
```

### Verify Running Container

```bash
docker ps
```

### Access API

Open the following URL:

```text
http://localhost:8000/docs
```

### Stop Container

```bash
docker stop tomato-api-v3
```

## Testing

Automated API tests are implemented using Pytest and FastAPI's TestClient.

### Run Tests

Install development dependencies:

```bash
pip install -r requirements-dev.txt
```

Execute the test suite:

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

All 7 API tests are passing.