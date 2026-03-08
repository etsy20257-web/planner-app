import { jsPDF } from 'jspdf';
import { plannerCategories } from './constants';
import { PlannerEntry } from './types';

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

export function formatDateTime(date: string) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(date));
}

export function exportEntriesToPdf(entries: PlannerEntry[], title: string) {
  const pdf = new jsPDF();
  let y = 20;

  pdf.setFontSize(18);
  pdf.text(title, 14, y);
  y += 10;

  entries.forEach((entry, index) => {
    if (y > 250) {
      pdf.addPage();
      y = 20;
    }
    const category = plannerCategories.find((item) => item.slug === entry.plannerSlug)?.title ?? entry.plannerSlug;
    pdf.setFontSize(12);
    pdf.text(`${index + 1}. ${entry.title}`, 14, y);
    y += 6;
    pdf.setFontSize(10);
    pdf.text(`Category: ${category} | View: ${entry.view} | Date: ${entry.date}`, 14, y);
    y += 6;
    const lines = pdf.splitTextToSize(entry.content || 'No content provided.', 180);
    pdf.text(lines, 14, y);
    y += lines.length * 5 + 8;
  });

  pdf.save(`${title.toLowerCase().replace(/\s+/g, '-')}.pdf`);
}

export function isValidUrl(value: string) {
  if (!value) return true;
  try {
    new URL(value);
    return true;
  } catch {
    return false;
  }
}

export function createId() {
  return crypto.randomUUID();
}
