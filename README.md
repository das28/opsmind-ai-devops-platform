
# OpsMind AI – System Health Monitoring

## Overview

A Python-based system health monitoring project developed
to demonstrate infrastructure monitoring, Linux troubleshooting,
exception handling, and incident management.

## Implemented Features

- CPU utilization monitoring.
- Memory utilization monitoring.
- Root filesystem monitoring.
- Windows C and D drive monitoring through WSL2.
- Threshold-based health classification.
- Overall system health assessment.
- Exception handling for unavailable filesystem paths.
- Assertion-based validation of health classification logic.

## Technologies Used

| Technology | Purpose |
|------------|---------|
| Python 3.12 | Monitoring and automation |
| psutil | System metrics collection |
| Ubuntu 24.04 LTS | Linux environment |
| WSL2 | Windows and Linux integration |
| Git and GitHub | Version control |

## Repository Structure

```text
opsmind-ai-devops-platform/
├── docs/
│   └── incidents/
│       ├── INC-001-high-disk-utilization.md
│       └── INC-002-docker-permission-denied.md
├── monitoring/
│   └── system_monitor.py
├── requirements.txt
├── .gitignore
└── README.md
```

## Installation and Execution

Clone the repository:

```bash
git clone https://github.com/das28/opsmind-ai-devops-platform.git
cd opsmind-ai-devops-platform
```

Create a virtual environment and install dependencies:

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

Run the monitoring script:

```bash
python monitoring/system_monitor.py
```

## Health Classification

| Status | Description |
|--------|-------------|
| HEALTHY | Utilization below the warning threshold |
| WARNING | Utilization reaches the warning threshold |
| CRITICAL | Utilization reaches the critical threshold |
| UNKNOWN | Metric is unavailable |

## Incident Reports

| Incident | Description | Status |
|----------|-------------|--------|
| INC-001 | High disk utilization | Mitigated |
| INC-002 | Docker socket permission denied | Resolved |

The incident reports document infrastructure issues,
troubleshooting steps, root causes, and corrective actions.

## Validation

The health classification logic has been validated using
Python assertions for all four health statuses.

## Author

**Prarthana Das**

DevOps Engineer

[GitHub Profile](https://github.com/das28)

