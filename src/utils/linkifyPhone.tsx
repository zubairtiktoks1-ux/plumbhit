import React from 'react';
import { BUSINESS_INFO } from '../data/businessInfo';

// Matches (877) 549-0728, 877-549-0728, 877.549.0728, 1-877-549-0728, +1 (877) 549-0728, etc.
const PHONE_REGEX = /(?:\+?1[-.\s]?)?(?:\(877\)|877)[-.\s]?549[-.\s]?0728/g;

export function linkifyPhone(
  text: string | undefined | null,
  linkClassName = 'text-emerald-700 font-bold underline hover:text-emerald-600'
): React.ReactNode {
  if (!text || !/549[-.\s]?0728/.test(text)) {
    return text;
  }

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const regex = new RegExp(PHONE_REGEX.source, 'g');

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const matchedText = match[0];
    parts.push(
      <a
        key={`tel-${match.index}`}
        href={`tel:+1${BUSINESS_INFO.formattedPhone}`}
        className={linkClassName}
      >
        {matchedText}
      </a>
    );
    lastIndex = match.index + matchedText.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}
