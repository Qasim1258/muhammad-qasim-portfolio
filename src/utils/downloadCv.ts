import type React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export async function handleDownloadCv(
  event?: React.MouseEvent<HTMLAnchorElement>
): Promise<void> {
  if (event) {
    event.preventDefault();
  }

  try {
    const response = await fetch(PERSONAL_INFO.cvPath, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const buffer = await response.arrayBuffer();
    const header = new TextDecoder('ascii').decode(buffer.slice(0, 5));
    if (!header.startsWith('%PDF-')) {
      throw new Error('Invalid PDF header');
    }

    const blob = new Blob([buffer], { type: 'application/pdf' });
    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = PERSONAL_INFO.cvFileName;
    link.rel = 'noopener noreferrer';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    window.setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 4000);
  } catch {
    const fallbackLink = document.createElement('a');
    fallbackLink.href = PERSONAL_INFO.cvPath;
    fallbackLink.download = PERSONAL_INFO.cvFileName;
    fallbackLink.target = '_blank';
    fallbackLink.rel = 'noopener noreferrer';
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    document.body.removeChild(fallbackLink);
  }
}
