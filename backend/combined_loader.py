"""
Combined Data Loader

Loads documents from both:
1. React Project files (components, pages, config)
2. Scraped Website data (real content, contact, services)

Priority: Website data first (real content), then React files (technical info)
"""

from typing import List
from langchain_core.documents import Document
import logging

from rag.loader import load_documents as load_react_documents
from web_scraper import WebsiteScraper

logger = logging.getLogger(__name__)


def load_all_documents() -> List[Document]:
    """
    Load documents from both React project and website scraping.
    
    Returns:
        List of documents combining both sources
    """
    
    all_documents = []
    
    print("\n" + "=" * 80)
    print("LOADING DOCUMENTS FROM MULTIPLE SOURCES")
    print("=" * 80 + "\n")
    
    # ========================================
    # Step 1: Scrape website for real data
    # ========================================
    print("STEP 1: Scraping Website Data")
    print("-" * 80)
    
    try:
        scraper = WebsiteScraper()
        website_docs = scraper.scrape_all_pages()
        all_documents.extend(website_docs)
        print(f"✓ Loaded {len(website_docs)} documents from website\n")
    except Exception as e:
        logger.warning(f"Failed to scrape website: {str(e)}")
        print(f"✗ Failed to scrape website: {str(e)}\n")
    
    # ========================================
    # Step 2: Load React project files
    # ========================================
    print("STEP 2: Loading React Project Files")
    print("-" * 80)
    
    try:
        react_docs = load_react_documents()
        
        # Filter: Keep only important React files
        important_react_docs = filter_important_react_files(react_docs)
        all_documents.extend(important_react_docs)
        
        print(f"✓ Loaded {len(important_react_docs)} important React files\n")
    except Exception as e:
        logger.warning(f"Failed to load React documents: {str(e)}")
        print(f"✗ Failed to load React documents: {str(e)}\n")
    
    # ========================================
    # Step 3: Summary
    # ========================================
    print("=" * 80)
    print("DOCUMENT LOADING SUMMARY")
    print("=" * 80)
    print(f"Total Documents: {len(all_documents)}")
    print(f"  - Website Data: {len([d for d in all_documents if d.metadata.get('type') == 'website_data'])}")
    print(f"  - React Files: {len([d for d in all_documents if d.metadata.get('type') != 'website_data'])}")
    print("=" * 80 + "\n")
    
    return all_documents


def filter_important_react_files(documents: List[Document]) -> List[Document]:
    """
    Filter React documents to keep only important ones.
    Remove low-value files like node_modules, dist, etc.
    
    Priority:
    1. Pages (website structure)
    2. Components (reusable UI)
    3. Services (business logic)
    4. Config files (settings, constants)
    5. Utilities (helpers)
    """
    
    important_categories = {
        "Pages",
        "Components",
        "Services",
        "Config",
        "Utilities",
        "Data",
    }
    
    # Filter by category
    filtered = [
        doc for doc in documents 
        if doc.metadata.get("category") in important_categories
    ]
    
    # Further filter: remove large code files without meaningful content
    final_filtered = []
    for doc in filtered:
        # Keep if it has actual content (not just code structure)
        content = doc.page_content
        
        # Skip if too much code, too little text
        if len(content) < 100:
            continue
        
        # Skip files that are just imports and syntax
        text_lines = [
            line for line in content.split("\n")
            if line.strip() and not line.strip().startswith("import")
        ]
        
        if len(text_lines) > 5:
            final_filtered.append(doc)
    
    return final_filtered


def load_documents_with_priority(priority="website") -> List[Document]:
    """
    Load documents with priority to either website or React data.
    
    Args:
        priority: "website" or "react"
    
    Returns:
        Sorted list of documents
    """
    
    documents = load_all_documents()
    
    if priority == "website":
        # Sort: website data first, then React
        website = [d for d in documents if d.metadata.get("type") == "website_data"]
        react = [d for d in documents if d.metadata.get("type") != "website_data"]
        return website + react
    else:
        # Sort: React first, then website
        react = [d for d in documents if d.metadata.get("type") != "website_data"]
        website = [d for d in documents if d.metadata.get("type") == "website_data"]
        return react + website


if __name__ == "__main__":
    docs = load_all_documents()
    
    print("\n" + "=" * 80)
    print("Sample Document")
    print("=" * 80)
    
    if docs:
        doc = docs[0]
        print(f"Source: {doc.metadata.get('source')}")
        print(f"Category: {doc.metadata.get('category')}")
        print(f"Type: {doc.metadata.get('type')}")
        print("\nContent Preview:")
        print(doc.page_content[:500])