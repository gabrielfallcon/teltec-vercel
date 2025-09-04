import {
  RichTextNode,
  RichTextMark,
  RichTextLink,
  RichTextBlock,
} from '@/interfaces/post';

function isTextNode(node: RichTextNode): node is RichTextMark {
  return 'text' in node;
}

function isLinkNode(node: RichTextNode): node is RichTextLink {
  return 'type' in node && node.type === 'link';
}

function isBlockNode(node: RichTextNode): node is RichTextBlock {
  return 'type' in node && node.type !== 'link';
}

export function richTextToHTML(
  blocks: RichTextNode[] | string | null | undefined
): string {
  if (!blocks) return ''; // proteção para null/undefined
  if (typeof blocks === 'string') return blocks;

  const serialize = (node: RichTextNode): string => {
    if (isTextNode(node)) {
      let text = node.text.replace(/\n/g, '<br>');
      if (node.bold) text = `<strong>${text}</strong>`;
      if (node.italic) text = `<em>${text}</em>`;
      if (node.underline) text = `<u>${text}</u>`;
      if (node.code) text = `<article>${text}</article>`;

      if (!text.length) text = '<br/>';
      return text;
    }

    if (isLinkNode(node)) {
      const children = node.children.map(serialize).join('');
      return `<a href="${node.url}" target="_blank" rel="noopener noreferrer">${children}</a>`;
    }

    if (isBlockNode(node)) {
      const children = node.children.map(serialize).join('');

      switch (node.type) {
        case 'paragraph':
          return `<p>${children}</p>`;

        case 'heading':
          if (node.level === 1) return `<h1>${children}</h1>`;
          if (node.level === 2) return `<h2>${children}</h2>`;
          if (node.level === 3) return `<h3>${children}</h3>`;
          return `<h${node.level}>${children}</h${node.level}>`; // fallback dinâmico

        case 'bulleted-list':
          return `<ul>${children}</ul>`;

        case 'numbered-list':
          return `<ol>${children}</ol>`;

        case 'list-item':
          return `<li>${children}</li>`;

        case 'quote':
          return `<blockquote>${children}</blockquote>`;

        case 'image':
          return `<img alt="Image Blog" src="${node.image.url}"/>`;

        default:
          return children;
      }
    }

    return '';
  };

  return blocks.map(serialize).join('');
}
