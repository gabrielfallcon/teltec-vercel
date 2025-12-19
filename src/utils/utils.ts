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

export function getCityAndState(branchName?: string | null) {
  if (!branchName) return '';

  return branchName.split('>').pop()?.trim() || '';
}
