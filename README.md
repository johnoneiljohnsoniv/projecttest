# Constella Ops · Telemetry Exchange Prototype

A static, clickable prototype for an enterprise dashboard where satellite operators route telemetry requests through a distributed telescope observer network.

## Features
- Configure telemetry pulls with bundle chips, window pickers, and priority routing.
- Visual observer availability, queue status, confidence chart, and audit timeline.
- Inline preset interaction that autofills observer notes for quick dispatches.

## Run locally
```bash
# from repo root
python3 -m http.server 4173
# visit http://localhost:4173
```

No build tooling is required—the prototype is pure HTML/CSS/JS served as-is.
