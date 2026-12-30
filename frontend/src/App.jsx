
import { useEffect, useRef, useState } from "react";
import {
  Leaf,
  Upload,
  ImagePlus,
  ShieldCheck,
  BrainCircuit,
  ScanSearch,
  ArrowRight,
  CheckCircle2,
  Sprout,
  Activity,
  X,
  LoaderCircle,
  FileImage,
  AlertCircle,
  RefreshCw,
  Microscope,
  Info,
} from "lucide-react";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:8000";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

function App() {
  const fileInputRef = useRef(null);
  const resultRef = useRef(null);

  const [image, setImage] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    return () => {
      if (image?.preview) {
        URL.revokeObjectURL(image.preview);
      }
    };
  }, [image]);

  useEffect(() => {
    if (result) {
      resultRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, [result]);

  const handleFile = (file) => {
    if (!file) return;

    setError("");
    setResult(null);

    if (!["image/jpeg", "image/png"].includes(file.type)) {
      setError("Unsupported format. Please upload a JPG or PNG image.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Image is too large. Please upload an image under 5 MiB.");
      return;
    }

    setImage({
      file,
      preview: URL.createObjectURL(file),
    });
  };

  const handleImageUpload = (event) => {
    handleFile(event.target.files?.[0]);

    // Allow selecting the same file again.
    event.target.value = "";
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    handleFile(event.dataTransfer.files?.[0]);
  };

  const removeImage = () => {
    setImage(null);
    setResult(null);
    setError("");
  };

  const handlePredict = async () => {
    if (!image || loading) return;

    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("file", image.file);

    try {
      const response = await fetch(
        `${API_BASE_URL.replace(/\/$/, "")}/predict`,
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.detail || "Prediction failed. Please try again.");
      }

      setResult(data);
    } catch (err) {
      setError(
        err.message ||
          "Unable to connect to the prediction service. Please check your connection."
      );
    } finally {
      setLoading(false);
    }
  };

  const formatDiseaseName = (name) => {
    return name
      .replace("Tomato___", "")
      .replaceAll("_", " ")
      .replace(" Two-spotted", " (Two-spotted)");
  };

  const isHealthy = result?.disease?.toLowerCase().includes("healthy");

  return (
    <div className="min-h-screen bg-[#f7faf7] text-slate-800">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#home" className="flex items-center gap-3">
            <div className="rounded-xl bg-green-600 p-2.5 text-white shadow-md shadow-green-200">
              <Leaf size={23} />
            </div>

            <div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900">
                LeafGuard<span className="text-green-600"> AI</span>
              </span>
              <p className="text-[10px] font-medium tracking-widest text-slate-400">
                INTELLIGENT PLANT HEALTH
              </p>
            </div>
          </a>

          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#home" className="transition hover:text-green-600">
              Home
            </a>
            <a href="#technology" className="transition hover:text-green-600">
              Technology
            </a>
            <a href="#how-it-works" className="transition hover:text-green-600">
              How it works
            </a>
          </div>

          <a
            href="#detect"
            className="rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
          >
            Try Detection <span className="ml-1">→</span>
          </a>
        </div>
      </nav>

      <main id="home" className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Hero */}
        <section className="grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-xs font-semibold text-green-700">
              <Sprout size={15} />
              AI-POWERED PLANT HEALTH ANALYSIS
            </div>

            <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.13] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Healthier crops start with{" "}
              <span className="text-green-600">smarter detection.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Identify potential tomato leaf diseases with deep learning.
              Simply upload a leaf image and receive an AI-generated
              classification in seconds.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#detect"
                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-green-200 transition hover:-translate-y-0.5 hover:bg-green-700"
              >
                Analyze a leaf <ArrowRight size={18} />
              </a>

              <a
                href="#how-it-works"
                className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-semibold text-slate-700 transition hover:border-green-300 hover:bg-green-50"
              >
                How it works
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-green-600" />
                10 disease classes
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-green-600" />
                Deep learning model
              </div>
            </div>
          </div>

          {/* Upload and prediction panel */}
          <div
            id="detect"
            className="scroll-mt-28 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-7"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <ScanSearch size={20} className="text-green-600" />
                  <h2 className="text-xl font-bold text-slate-900">
                    Leaf Analysis
                  </h2>
                </div>
                <p className="mt-1 text-sm text-slate-500">
                  Upload a tomato leaf image to get started.
                </p>
              </div>

              <span className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700">
                Ready
              </span>
            </div>

            {/* Upload area */}
            <div
              onDragOver={(event) => {
                event.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setIsDragging(false);
                }
              }}
              onDrop={handleDrop}
              className={`relative flex min-h-64 flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed p-5 text-center transition ${
                isDragging
                  ? "border-green-500 bg-green-50"
                  : image
                    ? "border-green-200 bg-green-50/40"
                    : "border-slate-300 bg-slate-50 hover:border-green-400 hover:bg-green-50/50"
              }`}
            >
              {image ? (
                <>
                  <img
                    src={image.preview}
                    alt="Uploaded tomato leaf"
                    className="max-h-64 w-full rounded-xl object-contain"
                  />

                  <button
                    onClick={removeImage}
                    className="absolute right-3 top-3 rounded-full bg-white p-2 text-slate-600 shadow-md transition hover:bg-red-50 hover:text-red-600"
                    aria-label="Remove image"
                  >
                    <X size={18} />
                  </button>

                  <div className="mt-4 flex max-w-full items-center gap-2 text-sm font-medium text-slate-700">
                    <FileImage size={17} className="shrink-0 text-green-600" />
                    <span className="max-w-64 truncate">{image.file.name}</span>
                  </div>

                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-3 text-sm font-semibold text-green-700 hover:text-green-800"
                  >
                    Change image
                  </button>
                </>
              ) : (
                <>
                  <div className="mb-4 rounded-2xl bg-white p-5 text-green-600 shadow-sm">
                    <ImagePlus size={36} />
                  </div>

                  <h3 className="text-lg font-bold text-slate-800">
                    Drop your leaf image here
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">
                    Or browse files from your device
                  </p>

                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-green-700"
                  >
                    <Upload size={18} />
                    Browse images
                  </button>

                  <p className="mt-4 text-xs text-slate-400">
                    JPG or PNG · Maximum file size 5 MiB
                  </p>
                </>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            {/* Error message */}
            {error && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
              >
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            {/* Analyze button */}
            <button
              disabled={!image || loading}
              onClick={handlePredict}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-4 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {loading ? (
                <>
                  <LoaderCircle size={19} className="animate-spin" />
                  Analyzing image...
                </>
              ) : (
                <>
                  <Microscope size={19} />
                  Analyze Leaf
                </>
              )}
            </button>

            {loading && (
              <p className="mt-3 text-center text-xs text-slate-500">
                Please wait while the model processes your image.
              </p>
            )}

            {/* Prominent prediction result */}
            {result && (
              <div
                ref={resultRef}
                aria-live="polite"
                className={`mt-7 scroll-mt-28 overflow-hidden rounded-2xl border shadow-sm ${
                  isHealthy
                    ? "border-green-200 bg-green-50"
                    : "border-amber-200 bg-amber-50"
                }`}
              >
                <div
                  className={`flex items-center gap-3 border-b px-5 py-4 ${
                    isHealthy
                      ? "border-green-200 bg-green-100/70"
                      : "border-amber-200 bg-amber-100/70"
                  }`}
                >
                  <div
                    className={`rounded-full p-2 ${
                      isHealthy
                        ? "bg-green-600 text-white"
                        : "bg-amber-500 text-white"
                    }`}
                  >
                    {isHealthy ? (
                      <CheckCircle2 size={21} />
                    ) : (
                      <AlertCircle size={21} />
                    )}
                  </div>

                  <div>
                    <h3 className="font-bold text-slate-900">
                      Analysis Complete
                    </h3>
                    <p className="text-xs text-slate-600">
                      Your image has been successfully analyzed.
                    </p>
                  </div>

                  <span
                    className={`ml-auto rounded-full bg-white px-3 py-1 text-xs font-semibold ${
                      isHealthy ? "text-green-700" : "text-amber-700"
                    }`}
                  >
                    Result Ready
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
                    Predicted classification
                  </p>

                  <h2 className="mt-3 text-2xl font-extrabold capitalize leading-snug text-slate-900 sm:text-3xl">
                    {formatDiseaseName(result.disease)}
                  </h2>

                  <div className="mt-6 rounded-xl border border-white bg-white p-4 sm:p-5">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-700">
                          Model confidence
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          Prediction score
                        </p>
                      </div>

                      <p className="text-3xl font-extrabold text-green-700">
                        {result.confidence}%
                      </p>
                    </div>

                    <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-green-500 transition-all duration-1000"
                        style={{
                          width: `${Math.min(
                            100,
                            Math.max(0, Number(result.confidence) || 0)
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex items-start gap-2 rounded-xl bg-white/70 p-3 text-xs leading-5 text-slate-600">
                    <Info size={16} className="mt-0.5 shrink-0 text-slate-500" />
                    Confidence is the model's prediction score, not a guarantee
                    of correctness. Consider expert confirmation before making
                    agricultural treatment decisions.
                  </div>

                  <button
                    onClick={removeImage}
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 py-3 font-semibold text-white transition hover:bg-green-700"
                  >
                    <RefreshCw size={17} />
                    Analyze another image
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Project statistics */}
        <section id="technology" className="scroll-mt-28 pb-20">
          <div className="mb-7">
            <p className="text-xs font-bold tracking-[0.2em] text-green-600">
              THE TECHNOLOGY
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Built on deep learning
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                value: "10",
                label: "Tomato classification classes",
                icon: Leaf,
              },
              {
                value: "95.69%",
                label: "Test dataset accuracy",
                icon: Activity,
              },
              {
                value: "MobileNetV2",
                label: "Transfer learning architecture",
                icon: BrainCircuit,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg hover:shadow-green-900/5"
                >
                  <div className="mb-5 inline-flex rounded-xl bg-green-50 p-3 text-green-600 transition group-hover:bg-green-600 group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="text-2xl font-extrabold text-slate-900">
                    {item.value}
                  </h3>

                  <p className="mt-2 text-sm text-slate-500">{item.label}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Accuracy measured on the project's held-out test dataset.
          </p>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="scroll-mt-28 pb-24">
          <div className="mx-auto mb-12 max-w-xl text-center">
            <p className="text-xs font-bold tracking-[0.2em] text-green-600">
              SIMPLE PROCESS
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900">
              How it works
            </h2>

            <p className="mt-3 leading-7 text-slate-500">
              Get a model-generated classification in three simple steps.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                number: "01",
                title: "Upload an image",
                description:
                  "Choose a clear JPG or PNG image of a tomato leaf.",
                icon: Upload,
              },
              {
                number: "02",
                title: "AI analysis",
                description:
                  "MobileNetV2 processes the image and predicts its class.",
                icon: BrainCircuit,
              },
              {
                number: "03",
                title: "View results",
                description:
                  "Review the predicted class and model confidence score.",
                icon: ShieldCheck,
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:border-green-200 hover:shadow-lg hover:shadow-green-900/5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-extrabold text-green-100">
                      {item.number}
                    </span>
                    <div className="rounded-xl bg-green-50 p-3 text-green-600">
                      <Icon size={24} />
                    </div>
                  </div>

                  <h3 className="mt-6 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:px-8">
          <div className="flex items-center gap-2 font-bold text-slate-900">
            <Leaf size={19} className="text-green-600" />
            LeafGuard AI
          </div>

          <p>Built with React, FastAPI and MobileNetV2.</p>

          <p>Tomato leaf disease classification project.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
