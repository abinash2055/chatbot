from pathlib import Path


def read_text_file(path: str | Path) -> str:
    path = Path(path)

    if not path.exists():
        return ""

    return path.read_text(
        encoding="utf-8",
        errors="ignore",
    )


def ensure_directory(path: str | Path):
    path = Path(path)
    path.mkdir(
        parents=True,
        exist_ok=True,
    )


def format_source(source: dict):
    return {
        "source": source.get("source"),
        "category": source.get("category"),
        "route": source.get("route"),
        "chunk": source.get("chunk"),
    }