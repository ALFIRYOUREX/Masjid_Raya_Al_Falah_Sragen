
FROM python:3.12-slim

# Direktori kerja container
WORKDIR /app

# Install uv
COPY --from=ghcr.io/astral-sh/uv:latest /uv /uvx /bin/

# Konfigurasi uv
ENV UV_COMPILE_BYTECODE=1
ENV UV_LINK_MODE=copy
ENV PYTHONUNBUFFERED=1

# Salin file dependency terlebih dahulu
COPY pyproject.toml uv.lock ./

# Install dependency sesuai uv.lock
RUN uv sync --frozen --no-dev

# Salin source code backend
COPY . .

# Aktifkan virtual environment
ENV PATH="/app/.venv/bin:$PATH"

EXPOSE 8000

# Jalankan Django melalui Gunicorn
CMD ["gunicorn", "config.wsgi:application", "--bind", "0.0.0.0:8000"]
