from pathlib import Path
from typing import List
import re
import json

from langchain_core.documents import Document

from config import (
    REACT_PROJECT_PATH,
    SUPPORTED_EXTENSIONS,
)

# Ignore folders that don't contain useful source code
IGNORE_FOLDERS = {
    "node_modules",
    ".git",
    "dist",
    "build",
    ".vite",
    ".next",
    "coverage",
    "__pycache__",
    "backend",
    "vector_db",
    "data",
}

# Ignore files
IGNORE_FILES = {
    "package-lock.json",
    "yarn.lock",
    "pnpm-lock.yaml",
}

# High-value file patterns
HIGH_VALUE_PATTERNS = {
    "config": r"(config|constant|data)",
    "content": r"(content|text|description)",
    "company": r"(company|about|team|mission|vision)",
    "service": r"(service|feature|benefit|solution)",
    "contact": r"(contact|email|phone|address)",
}


def should_skip(path: Path) -> bool:
    """Return True if the file should be skipped."""

    parts = set(path.parts)

    if parts & IGNORE_FOLDERS:
        return True

    if path.name in IGNORE_FILES:
        return True

    if path.suffix.lower() not in SUPPORTED_EXTENSIONS:
        return True

    return False


def detect_category(relative_path: Path) -> str:
    """Categorize the document."""

    path = str(relative_path).replace("\\", "/").lower()

    if "pages/" in path:
        return "Pages"

    if "components/" in path:
        return "Components"

    if "services/" in path:
        return "Services"

    if "hooks/" in path:
        return "Hooks"

    if "utils/" in path or "config" in path:
        return "Config"

    if "assets/" in path:
        return "Assets"

    if "public/" in path:
        return "Public"

    return "Other"


def guess_route(relative_path: Path):
    """
    Guess website route from file location.
    """

    path = relative_path.as_posix()

    if "pages/" not in path:
        return None

    page = path.split("pages/")[-1]

    page = page.replace(".jsx", "")
    page = page.replace(".js", "")
    page = page.replace(".tsx", "")
    page = page.replace(".ts", "")

    if page.lower() == "home" or page.lower() == "index":
        return "/"

    return "/" + page.replace("\\", "/").replace("Page", "").lower()


def load_documents() -> List[Document]:
    """
    Load every supported frontend file into LangChain Documents.
    Extracts meaningful text content from source code files.
    Prioritizes real content over code structure.
    Also loads structured data from backend/data folder.
    """

    documents = []

    # Load from backend data folder (JSON files with contact, services, etc.)
    data_path = Path(__file__).parent.parent / "data"
    if data_path.exists():
        for file in data_path.rglob("*"):
            if not file.is_file():
                continue
            if file.suffix.lower() != ".json":
                continue
            try:
                raw_text = file.read_text(
                    encoding="utf-8",
                    errors="ignore",
                )
                content = extract_json_content(raw_text)
                if content.strip():
                    metadata = {
                        "source": f"data/{file.name}",
                        "filename": file.name,
                        "extension": file.suffix,
                        "category": "Data",
                        "route": None,
                        "type": "structured_data",
                    }
                    documents.append(
                        Document(
                            page_content=content,
                            metadata=metadata,
                        )
                    )
            except Exception:
                continue

    for file in REACT_PROJECT_PATH.rglob("*"):

        if not file.is_file():
            continue

        if should_skip(file):
            continue

        try:
            raw_text = file.read_text(
                encoding="utf-8",
                errors="ignore",
            )

        except Exception:
            continue

        relative = file.relative_to(REACT_PROJECT_PATH)

        metadata = {
            "source": str(relative).replace("\\", "/"),
            "filename": file.name,
            "extension": file.suffix,
            "category": detect_category(relative),
            "route": guess_route(relative),
            "type": "react_file",
        }

        content = extract_content(raw_text, file.suffix, metadata)

        if not content.strip():
            continue

        documents.append(
            Document(
                page_content=content,
                metadata=metadata,
            )
        )

    print(f"Loaded {len(documents)} documents total")
    print(f"  - From data folder: {len([d for d in documents if d.metadata.get('type') == 'structured_data'])}")

    return documents


def extract_content(content: str, extension: str, metadata: dict = None) -> str:
    """Extract readable text content from various file types."""

    ext = extension.lower()

    if ext in (".jsx", ".tsx"):
        return extract_jsx_content(content)

    if ext == ".json":
        return extract_json_content(content)

    if ext in (".html", ".htm"):
        return extract_html_content(content)

    if ext in (".js", ".ts"):
        return extract_js_content(content)

    if ext == ".md":
        return content

    if ext == ".css":
        return extract_css_content(content)

    return content


def extract_jsx_content(content: str) -> str:
    """Extract readable text from JSX/TSX source code - improved for content."""

    parts = []

    # 1. Extract data arrays and objects FIRST (these have actual content)
    data_sections = extract_data_structures(content)
    if data_sections:
        parts.append(data_sections)

    # 2. Extract text from comments (often contains description)
    comments = extract_comments(content)
    if comments:
        parts.append(comments)

    # 3. Extract text content from JSX elements
    text_content = extract_jsx_text(content)
    if text_content:
        parts.append(text_content)

    return "\n\n".join(parts)


def extract_comments(content: str) -> str:
    """Extract meaningful comments from code."""
    
    parts = []
    
    # Single line comments
    single_line = re.findall(r"//\s*(.+?)(?:\n|$)", content)
    if single_line:
        useful = [c for c in single_line if len(c) > 10 and not c.startswith("!")]
        if useful:
            parts.extend(useful)
    
    # Multi-line comments
    multi_line = re.findall(r"/\*\s*([\s\S]*?)\*/", content)
    if multi_line:
        useful = [c.strip() for c in multi_line if len(c.strip()) > 10]
        if useful:
            parts.extend(useful)
    
    return "\n".join(parts)


def extract_jsx_text(content: str) -> str:
    """Extract plain text from JSX content."""
    
    text = content
    
    # Remove import statements
    text = re.sub(r"^import\s+.*?;\s*$", "", text, flags=re.MULTILINE)
    text = re.sub(r"^export\s+.*?;\s*$", "", text, flags=re.MULTILINE)
    
    # Remove JSX tags but keep content
    text = re.sub(r"<[^>]+>", " ", text)
    
    # Remove JSX expressions {expr}
    text = re.sub(r"\{([^}]+)\}", r"\1", text)
    
    # Remove styling
    text = re.sub(r"style=\{[^}]+\}", "", text)
    text = re.sub(r"className=['\"][^'\"]*['\"]", "", text)
    
    # Remove event handlers
    text = re.sub(r"on\w+\s*=\s*\{[^}]+\}", "", text)
    
    # Remove double quotes and clean up
    text = re.sub(r"[\"\']", " ", text)
    
    # Clean whitespace
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{2,}", "\n", text)
    
    # Remove lines that are just code
    lines = []
    for line in text.split("\n"):
        stripped = line.strip()
        if stripped and len(stripped) > 5:
            # Skip pure code lines
            if not any(op in stripped for op in ["=>", "&&", "||", "?:", "!=="]):
                lines.append(line)
    
    return "\n".join(lines).strip()


def extract_data_structures(content: str) -> str:
    """Extract data from arrays and objects in the code."""

    sections = []

    NON_CONTENT_NAMES = {
        "mapSrc", "inputStyle", "handleChange", "handleSubmit",
        "setFormData", "setStatus", "setLoading", "formData",
        "status", "loading", "teamImages", "galleryImages",
        "galleryImagesEntries", "navigate", "e", "event",
        "style", "styles", "className", "props", "state",
    }

    def extract_values_from_obj(obj_content):
        """Extract all meaningful string values from an object/array content."""
        values = []
        # Extract label/value pairs (common in contact details)
        label_matches = re.findall(r'"label":\s*"([^"]+)"', obj_content)
        value_matches = re.findall(r'"value":\s*"([^"]+)"', obj_content)
        href_matches = re.findall(r'"href":\s*"([^"]+)"', obj_content)

        # Pair labels with values
        for i, label in enumerate(label_matches):
            if i < len(value_matches):
                values.append(f"{label}: {value_matches[i]}")
            elif i < len(href_matches):
                values.append(f"{label}: {href_matches[i]}")
            else:
                values.append(f"{label}")

        # Extract standalone values (emails, phones, addresses)
        for val in value_matches:
            if val not in values:
                values.append(val)

        # Extract emails and phones directly using patterns
        emails = re.findall(r'[\w\.-]+@[\w\.-]+\.\w+', obj_content)
        phones = re.findall(r'\+?\d{1,3}[\s-]?[\d\s]{7,15}', obj_content)
        for email in emails:
            if email not in values:
                values.append(email)
        for phone in phones:
            if phone not in values:
                values.append(phone)

        return values

    # Find exported arrays: export const name = [...]
    array_pattern = r"(?:export\s+)?const\s+(\w+)\s*=\s*\[([\s\S]*?)\];"
    for match in re.finditer(array_pattern, content):
        name = match.group(1)
        if name in NON_CONTENT_NAMES or name.startswith("_"):
            continue
        array_body = match.group(2)
        values = extract_values_from_obj(array_body)
        if values:
            sections.append(f"[{name}]\n" + "\n".join(values[:20]))

    # Find exported objects: export const name = {...}
    obj_pattern = r"(?:export\s+)?const\s+(\w+)\s*=\s*\{([\s\S]*?)\};"
    for match in re.finditer(obj_pattern, content):
        name = match.group(1)
        if name in NON_CONTENT_NAMES or name.startswith("_"):
            continue
        obj_body = match.group(2)
        strings = re.findall(r'["\']([^"\']+)["\']', obj_body)
        if strings:
            sections.append(f"[{name}]\n" + "\n".join(strings[:20]))

    return "\n\n".join(sections)


def extract_json_content(content: str) -> str:
    """Extract readable text from JSON files."""

    try:
        data = json.loads(content)
        
        # Extract all string values that look like content
        strings = []
        
        def extract_strings(obj):
            if isinstance(obj, dict):
                for v in obj.values():
                    extract_strings(v)
            elif isinstance(obj, list):
                for v in obj:
                    extract_strings(v)
            elif isinstance(obj, str) and len(obj) > 5:
                strings.append(obj)
        
        extract_strings(data)
        
        if strings:
            return "\n".join(strings[:50])  # First 50 strings
        
        return json.dumps(data, indent=2, ensure_ascii=False)
    except json.JSONDecodeError:
        return content


def extract_html_content(content: str) -> str:
    """Extract readable text from HTML files."""

    text = content
    text = re.sub(r"<script[^>]*>[\s\S]*?</script>", "", text, flags=re.IGNORECASE)
    text = re.sub(r"<style[^>]*>[\s\S]*?</style>", "", text, flags=re.IGNORECASE)
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"&nbsp;", " ", text)
    text = re.sub(r"&amp;", "&", text)
    text = re.sub(r"&lt;", "<", text)
    text = re.sub(r"&gt;", ">", text)
    text = re.sub(r"&quot;", '"', text)
    text = re.sub(r"&#\d+;", "", text)
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n\s*\n", "\n", text)
    return text.strip()


def extract_js_content(content: str) -> str:
    """Extract readable text from JavaScript/TypeScript files."""

    text = content

    # Remove import/export statements
    text = re.sub(r"^import\s+.*?;\s*$", "", text, flags=re.MULTILINE)
    text = re.sub(r"^export\s+.*?;\s*$", "", text, flags=re.MULTILINE)

    # Extract comments
    comments = extract_comments(text)
    if comments:
        return comments

    # Extract string literals
    strings = re.findall(r'["\']([^"\']+)["\']', text)

    if strings:
        # Filter meaningful strings
        useful = [s for s in strings if len(s) > 10]
        if useful:
            return "\n".join(useful[:30])

    return ""


def extract_css_content(content: str) -> str:
    """Extract readable text from CSS files (class names, etc.)."""

    # Extract class names and IDs
    classes = re.findall(r"\.([a-zA-Z_][\w-]*)", content)
    ids = re.findall(r"#([a-zA-Z_][\w-]*)", content)

    parts = []

    if classes:
        parts.append("Classes: " + ", ".join(set(classes)))

    if ids:
        parts.append("IDs: " + ", ".join(set(ids)))

    # Extract content from CSS custom properties (variables)
    vars = re.findall(r"--([\w-]+)\s*:\s*([^;]+);", content)
    if vars:
        parts.append("Variables:\n" + "\n".join(f"{k}: {v.strip()}" for k, v in vars))

    return "\n\n".join(parts)


if __name__ == "__main__":
    docs = load_documents()

    print("-" * 60)
    print("Total Documents:", len(docs))
    print("-" * 60)

    if docs:
        print(docs[0].metadata)
        print()
        print(docs[0].page_content[:500])