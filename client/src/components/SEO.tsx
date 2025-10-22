import { useEffect } from "react";

interface SEOProps {
  title: string;
  description: string;
  ogImage?: string;
  path?: string;
}

export function SEO({ title, description, ogImage, path = "" }: SEOProps) {
  useEffect(() => {
    document.title = `${title} | Podlahy Premium`;

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", description);
    }

    // Open Graph tags
    updateMetaTag("og:title", `${title} | Podlahy Premium`);
    updateMetaTag("og:description", description);
    updateMetaTag("og:type", "website");
    updateMetaTag("og:url", `https://podlahy-premium.cz${path}`);
    if (ogImage) {
      updateMetaTag("og:image", ogImage);
    }

    // Twitter Card
    updateMetaTag("twitter:card", "summary_large_image", "name");
    updateMetaTag("twitter:title", `${title} | Podlahy Premium`, "name");
    updateMetaTag("twitter:description", description, "name");
    if (ogImage) {
      updateMetaTag("twitter:image", ogImage, "name");
    }
  }, [title, description, ogImage, path]);

  return null;
}

function updateMetaTag(property: string, content: string, type: "property" | "name" = "property") {
  let element = document.querySelector(`meta[${type}="${property}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(type, property);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}
