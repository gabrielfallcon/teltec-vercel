type HtmlContentProps = {
  html?: string;
};

export function HtmlContent({ html }: HtmlContentProps) {
  if (!html) return null;

  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
