from fastapi.testclient import TestClient

from app.main import app,MAX_FILE_SIZE

client = TestClient(app)


def test_home():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["message"] == (
        "Tomato Disease Classification API is running!"
    )


def test_unsupported_file():
    response = client.post(
        "/predict",
        files={
            "file": ("test.txt", b"Hello", "text/plain")
        }
    )

    assert response.status_code == 400


def test_empty_file():
    response = client.post(
        "/predict",
        files={
            "file": ("empty.jpg", b"", "image/jpeg")
        }
    )

    assert response.status_code == 400


def test_corrupted_image():
    response = client.post(
        "/predict",
        files={
            "file": ("corrupted.jpg", b"not an actual image", "image/jpeg")
        }
    )

    assert response.status_code == 400


from pathlib import Path


def test_valid_image():
    image_path = Path(
        "data/raw/Tomato___Septoria_leaf_spot/"
        "ea4c1935-bc73-4e5f-9f31-eb9f7a22fbd4___JR_Sept.L.S 2537.JPG"
    )

    with image_path.open("rb") as image:
        response = client.post(
            "/predict",
            files={
                "file": (
                    "leaf.jpg",
                    image,
                    "image/jpeg"
                )
            }
        )

    assert response.status_code == 200
    assert response.json()["disease"] == "Tomato___Septoria_leaf_spot"
    assert 0 <= response.json()["confidence"] <= 100

def test_prediction_internal_error(monkeypatch):
    def mock_prediction(image_bytes):
        raise RuntimeError("Simulated model failure")

    monkeypatch.setattr("app.main.predict_image", mock_prediction)

    response = client.post(
        "/predict",
        files={"file": ("leaf.jpg", b"fake image data", "image/jpeg")}
    )

    assert response.status_code == 500
    assert response.json()["detail"] == (
        "An internal error occurred during prediction."
    )

def test_oversized_file():
    oversized_content = b"x" * (MAX_FILE_SIZE + 1)

    response = client.post(
        "/predict",
        files={"file": ("large.jpg", oversized_content, "image/jpeg")}
    )

    assert response.status_code == 413