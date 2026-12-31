
from fastapi import APIRouter, HTTPException
from docker.errors import DockerException

from application.backend.services.docker_service import (
    get_containers,
    get_container_summary
)

router = APIRouter(
    prefix="/api/containers",
    tags=["Docker"]
)


@router.get("")
def list_containers():
    try:
        return get_containers()

    except DockerException:
        raise HTTPException(
            status_code=503,
            detail="Docker engine is unavailable"
        )


@router.get("/summary")
def container_summary():
    try:
        return get_container_summary()

    except DockerException:
        raise HTTPException(
            status_code=503,
            detail="Docker engine is unavailable"
        )
