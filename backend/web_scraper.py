import requests
from bs4 import BeautifulSoup
from typing import List, Dict
from langchain_core.documents import Document
import logging

logger = logging.getLogger(__name__)

# Target website
WEBSITE_URL = "https://aasiiitech.com"

# Important pages to scrape
PAGES_TO_SCRAPE = {
    "/": "Home",
    "/about": "About Us",
    "/services": "Services",
    "/contact": "Contact",
    "/portfolio": "Portfolio",
    "/careers": "Careers",
    "/blog": "Blog",
    "/pricing": "Pricing",
}


class WebsiteScraper:
    """
    Scrapes company website for real data (contact, services, about, etc.)
    """

    def __init__(self, base_url: str = WEBSITE_URL):
        self.base_url = base_url.rstrip("/")
        self.session = requests.Session()
        self.session.headers.update({
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        })

    def scrape_page(self, path: str) -> Dict:
        """
        Scrape a single page and extract structured data.
        """
        try:
            url = f"{self.base_url}{path}"
            response = self.session.get(url, timeout=10)
            response.raise_for_status()

            soup = BeautifulSoup(response.content, "html.parser")

            # Extract page title
            title = soup.find("title")
            page_title = title.text.strip() if title else "Unknown"

            # Remove script and style elements
            for script in soup(["script", "style"]):
                script.decompose()

            # Extract text
            text = soup.get_text(separator="\n", strip=True)

            # Extract headings
            headings = []
            for h in soup.find_all(["h1", "h2", "h3", "h4"]):
                if h.text.strip():
                    headings.append(h.text.strip())

            # Extract links
            links = []
            for a in soup.find_all("a", href=True):
                href = a["href"]
                link_text = a.text.strip()
                if link_text and not href.startswith("javascript"):
                    links.append({
                        "text": link_text,
                        "url": href,
                    })

            # Extract contact info
            contact_info = self.extract_contact_info(soup)

            # Extract emails
            emails = self.extract_emails(text)

            # Extract phone numbers
            phones = self.extract_phones(text)

            return {
                "url": url,
                "path": path,
                "page_title": page_title,
                "text": text,
                "headings": headings,
                "links": links,
                "contact_info": contact_info,
                "emails": emails,
                "phones": phones,
            }

        except Exception as e:
            logger.error(f"Error scraping {path}: {str(e)}")
            return None

    def extract_contact_info(self, soup: BeautifulSoup) -> Dict:
        """
        Extract contact information from page.
        """
        contact = {
            "emails": [],
            "phones": [],
            "addresses": [],
            "websites": [],
        }

        # Look for common contact containers
        for div in soup.find_all("div"):
            class_name = " ".join(div.get("class", [])).lower()
            if any(keyword in class_name for keyword in ["contact", "footer", "info", "social"]):
                # Extract emails
                for a in div.find_all("a", href=True):
                    href = a["href"]
                    if href.startswith("mailto:"):
                        email = href.replace("mailto:", "").split("?")[0]
                        if email and email not in contact["emails"]:
                            contact["emails"].append(email)
                    elif href.startswith("tel:"):
                        phone = href.replace("tel:", "")
                        if phone and phone not in contact["phones"]:
                            contact["phones"].append(phone)

        return contact

    def extract_emails(self, text: str) -> List[str]:
        """
        Extract email addresses from text.
        """
        import re
        pattern = r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b'
        emails = re.findall(pattern, text)
        return list(set(emails))

    def extract_phones(self, text: str) -> List[str]:
        """
        Extract phone numbers from text.
        """
        import re
        patterns = [
            r'\+?1?\s*\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})',
            r'\+[0-9]{1,3}\s?[0-9]{6,14}',
        ]
        phones = []
        for pattern in patterns:
            matches = re.findall(pattern, text)
            for match in matches:
                if isinstance(match, tuple):
                    phone = "".join(match)
                else:
                    phone = match
                if phone and phone not in phones:
                    phones.append(phone)
        return phones

    def scrape_all_pages(self) -> List[Document]:
        """
        Scrape all important pages and return as LangChain Documents.
        """
        documents = []

        print("\n" + "=" * 60)
        print("Scraping website:", self.base_url)
        print("=" * 60 + "\n")

        for path, category in PAGES_TO_SCRAPE.items():
            print(f"Scraping {category}... ({path})")

            page_data = self.scrape_page(path)

            if not page_data:
                continue

            # Build rich content
            content_parts = []

            # Add title
            content_parts.append(f"# {page_data['page_title']}")

            # Add headings and summary
            if page_data["headings"]:
                content_parts.append("\n## Sections")
                for heading in page_data["headings"][:10]:  # First 10 headings
                    content_parts.append(f"- {heading}")

            # Add contact info if found
            if page_data["contact_info"]["emails"]:
                content_parts.append("\n## Email Contacts")
                for email in page_data["contact_info"]["emails"]:
                    content_parts.append(f"- {email}")

            if page_data["contact_info"]["phones"]:
                content_parts.append("\n## Phone Contacts")
                for phone in page_data["contact_info"]["phones"]:
                    content_parts.append(f"- {phone}")

            # Add extracted emails/phones from full text
            if page_data["emails"]:
                content_parts.append("\n## Email Addresses")
                for email in page_data["emails"][:5]:
                    content_parts.append(f"- {email}")

            if page_data["phones"]:
                content_parts.append("\n## Phone Numbers")
                for phone in page_data["phones"][:5]:
                    content_parts.append(f"- {phone}")

            # Add main text (first 2000 chars to avoid too much)
            text_preview = page_data["text"][:2000]
            content_parts.append(f"\n## Content\n{text_preview}")

            # Combine content
            full_content = "\n".join(content_parts)

            # Create metadata
            metadata = {
                "source": page_data["url"],
                "filename": f"website_{category.lower().replace(' ', '_')}.html",
                "category": "Website",
                "page_category": category,
                "route": path,
                "type": "website_data",
            }

            # Create document
            doc = Document(
                page_content=full_content,
                metadata=metadata,
            )

            documents.append(doc)

            print(f"  ✓ Extracted {len(page_data['emails'])} emails, {len(page_data['phones'])} phones")

        print("\n" + "=" * 60)
        print(f"Total pages scraped: {len(documents)}")
        print("=" * 60 + "\n")

        return documents


if __name__ == "__main__":
    scraper = WebsiteScraper()
    docs = scraper.scrape_all_pages()

    print(f"\nCreated {len(docs)} documents from website.")

    if docs:
        print("\nFirst document preview:")
        print(docs[0].metadata)
        print("\n" + docs[0].page_content[:500])