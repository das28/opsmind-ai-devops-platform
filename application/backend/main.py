
from fastapi import FastAPI
from application.backend.routes.docker_routes import router as docker_router

app = FastAPI(
    title="OpsMind AI API",
    description="Intelligent DevOps Operations Platform",
    version="1.0.0"
)

app.include_router(docker_router)


@app.get("/")
def root():
    return {
        "application": "OpsMind AI",
        "message": "Backend is running"
    }


@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "service": "opsmind-backend",
        "version": "1.0.0"
    }
