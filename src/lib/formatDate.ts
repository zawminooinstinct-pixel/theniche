import type { Lang } from '@/lib/LanguageContext';

export function formatDate(isoDate: string, lang: Lang): string {
  const date = new Date(isoDate.replace(' ', 'T'));
  if (Number.isNaN(date.getTime())) return '';
  try {
    return new Intl.DateTimeFormat(lang === 'my' ? 'my-MM' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(date);
  } catch {
    return date.toLocaleDateString();
  }
}

export function readingTime(content: string, lang: Lang): string {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return lang === 'my' ? `${minutes} မိနစ် ဖတ်ရန်` : `${minutes} min read`;
}
