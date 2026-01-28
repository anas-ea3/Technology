/**
 * FAQPage schema component for structured data.
 * Optimizes FAQ sections for AI search engines and featured snippets.
 */

/**
 * FAQ item structure for schema generation.
 * Represents a single question-answer pair.
 */
export interface FAQItem {
  /**
   * The question text.
   * Should be phrased as a natural question users would ask.
   */
  question: string;

  /**
   * The answer text.
   * Should provide a clear, concise response to the question.
   */
  answer: string;
}

/**
 * Props for the FAQ schema component.
 * Accepts an array of FAQ items to render as structured data.
 */
interface FAQSchemaProps {
  /**
   * Array of FAQ items to include in the schema.
   * Each item should have a question and answer.
   */
  items: FAQItem[];
}

/**
 * FAQPage structured data component.
 * Renders JSON-LD schema markup for FAQ sections to appear in search results.
 */
export function FAQSchema({ items }: FAQSchemaProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
