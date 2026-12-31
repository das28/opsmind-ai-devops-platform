
import docker


def get_containers():
    client = docker.from_env(timeout=5)

    try:
        containers = client.containers.list(all=True)

        result = []

        for container in containers:
            state = container.attrs.get("State", {})

            result.append({
                "id": container.short_id,
                "name": container.name,
                "image": container.attrs.get(
                    "Config", {}
                ).get("Image", "unknown"),
                "status": container.status,
                "exit_code": state.get("ExitCode"),
                "created": container.attrs.get("Created"),
                "started_at": state.get("StartedAt"),
                "finished_at": state.get("FinishedAt")
            })

        return result

    finally:
        client.close()


def get_container_summary():
    containers = get_containers()

    return {
        "total": len(containers),
        "running": sum(
            c["status"] == "running"
            for c in containers
        ),
        "exited": sum(
            c["status"] == "exited"
            for c in containers
        ),
        "other": sum(
            c["status"] not in ("running", "exited")
            for c in containers
        )
    }
