# INC-002: Docker Permission Denied

## Incident Details

- Date: 2026-12-17
- Environment: Ubuntu 24.04 LTS (WSL2)
- Severity: Medium
- Status: Resolved

## Problem Statement

The non-root Linux user was unable to execute Docker
commands due to insufficient permissions to access
the Docker daemon socket.

## Symptoms

- Docker commands failed with permission denied.
- Docker commands worked when executed using sudo.

## Impact

- Unable to manage containers as a regular user.
- Dependency on elevated privileges for Docker commands.
- Interruption to the development workflow.

## Root Cause Analysis

The Linux user was not a member of the docker group.

The Docker daemon socket at /var/run/docker.sock
was owned by root and the docker group.

## Troubleshooting

Checked Docker socket permissions:

    ls -l /var/run/docker.sock

Checked current user group membership:

    groups

Verified Docker daemon accessibility:

    sudo docker ps

## Resolution

Added the current user to the docker group:

    sudo usermod -aG docker "$USER"

Activated the updated group membership:

    newgrp docker

Verified the resolution:

    groups
    docker ps
    docker info

## Validation

- Docker group membership: Passed
- Docker access without sudo: Passed
- Docker daemon connectivity: Passed
- Existing containers accessible: Passed

## Security Considerations

Membership in the docker group provides privileges
effectively equivalent to root access.

Docker group membership should only be granted
to authorized and trusted users.

## Preventive Actions

- Validate user permissions during environment setup.
- Document Docker installation requirements.
- Avoid granting unnecessary elevated privileges.
- Consider rootless Docker where appropriate.

## Lessons Learned

Investigate user permissions, group membership and
socket ownership before modifying service configurations.

