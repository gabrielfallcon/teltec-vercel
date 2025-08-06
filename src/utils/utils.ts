import { RichTextBlock } from '@/interfaces/post';

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Janeiro é 0
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
};

export function getShareUrls(postUrl: string, postTitle: string) {
  const encodedUrl = encodeURIComponent(postUrl);
  const encodedTitle = encodeURIComponent(postTitle);

  return {
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    instagram: 'https://www.instagram.com/teltecdata/',
    copy: postUrl,
  };
}

export function richTextToHTML(blocks: RichTextBlock[] | string): string {
  if (typeof blocks === 'string') return blocks;
  return blocks
    .map(block => {
      const content = block.children
        .map(child => {
          const text = child.text;
          if (child.code) {
            return `<code>${text}</code>`;
          }
          return text;
        })
        .join('');

      switch (block.type) {
        case 'paragraph':
          return `<p>${content}</p>`;
        case 'heading':
          return `<h2>${content}</h2>`;
        // Adicione mais tipos se necessário
        default:
          return `<div>${content}</div>`;
      }
    })
    .join('');
}
