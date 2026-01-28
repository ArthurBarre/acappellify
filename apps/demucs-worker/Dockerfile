# syntax=docker/dockerfile:1.4
FROM python:3.10-slim AS base
WORKDIR /app

COPY requirements.txt .

# (optionnel mais recommandé) deps système utiles pour certains wheels
RUN apt-get update && apt-get install -y --no-install-recommends \
    ffmpeg \
 && rm -rf /var/lib/apt/lists/*
RUN --mount=type=cache,target=/root/.cache/pip \
    pip3 install --no-cache-dir -r requirements.txt

COPY . .

# -------- DEV --------
FROM base AS dev
ENV PYTHONUNBUFFERED=1
CMD ["watchmedo", "auto-restart", "--directory=app", "--pattern=*.py", "--recursive", "--ignore-patterns=separated/*;uploads/*", "--", "python3", "app/app.py"]

# -------- PROD --------
FROM base AS prod
ENV PYTHONUNBUFFERED=1
CMD ["python3", "app.py"]
