import type { jsPDF as JsPDF } from 'jspdf';

export interface PdfDocumentInput {
  title: string;
  lines: string[];
  fileName: string;
}

export interface IdCardInput {
  schoolName: string;
  schoolAddress: string;
  schoolPhone: string;
  fullName: string;
  role: string;
  identifier: string;
  className?: string;
  issueDate: string;
  expiryDate: string;
  theme: 'emerald' | 'navy' | 'gold';
}

export async function downloadSimplePdf(input: PdfDocumentInput): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF();

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(input.title, 20, 24);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  input.lines.forEach((line, index) => {
    doc.text(line, 20, 40 + index * 8);
  });

  doc.save(input.fileName);
}

function themeColors(theme: IdCardInput['theme']) {
  if (theme === 'navy') return { primary: '#0b1729', accent: '#22c55e', soft: '#e8f7ef' };
  if (theme === 'gold') return { primary: '#14213d', accent: '#fbbf24', soft: '#fff7db' };
  return { primary: '#0f766e', accent: '#22c55e', soft: '#e8f7ef' };
}

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

function drawQrPattern(doc: JsPDF, value: string, x: number, y: number) {
  const size = 2.2;
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }

  doc.setFillColor('#14213d');
  for (let row = 0; row < 9; row += 1) {
    for (let col = 0; col < 9; col += 1) {
      const finder =
        (row < 3 && col < 3) ||
        (row < 3 && col > 5) ||
        (row > 5 && col < 3);
      const bit = ((hash >> ((row * 9 + col) % 24)) & 1) === 1;
      if (finder || bit) doc.rect(x + col * size, y + row * size, size * 0.82, size * 0.82, 'F');
    }
  }
}

export async function downloadIdCardsPdf(cards: IdCardInput[], fileName = 'school-id-cards.pdf'): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });

  cards.forEach((card, index) => {
    if (index > 0 && index % 6 === 0) doc.addPage();

    const pageIndex = index % 6;
    const col = pageIndex % 3;
    const row = Math.floor(pageIndex / 3);
    const x = 12 + col * 95;
    const y = 14 + row * 92;
    const colors = themeColors(card.theme);

    doc.setFillColor('#ffffff');
    doc.roundedRect(x, y, 82, 54, 3, 3, 'F');
    doc.setDrawColor('#dbe5ef');
    doc.roundedRect(x, y, 82, 54, 3, 3, 'S');

    doc.setFillColor(colors.primary);
    doc.roundedRect(x, y, 82, 17, 3, 3, 'F');
    doc.setFillColor(colors.accent);
    doc.circle(x + 72, y + 8, 11, 'F');

    doc.setTextColor('#ffffff');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text(card.schoolName.toUpperCase(), x + 6, y + 7, { maxWidth: 52 });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6);
    doc.text('OFFICIAL SCHOOL ID', x + 6, y + 13);

    doc.setFillColor(colors.soft);
    doc.circle(x + 17, y + 31, 10, 'F');
    doc.setTextColor(colors.primary);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text(initials(card.fullName), x + 17, y + 33, { align: 'center' });

    doc.setTextColor('#14213d');
    doc.setFontSize(9);
    doc.text(card.fullName, x + 32, y + 27, { maxWidth: 44 });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.text(card.role, x + 32, y + 33);
    doc.text(card.identifier, x + 32, y + 39);
    if (card.className) doc.text(card.className, x + 32, y + 45);

    doc.setFillColor('#f8fafc');
    doc.roundedRect(x + 6, y + 47, 70, 5, 1.5, 1.5, 'F');
    doc.setTextColor('#64748b');
    doc.setFontSize(5.5);
    doc.text(`Issued ${card.issueDate}  |  Expires ${card.expiryDate}`, x + 8, y + 50.5);

    drawQrPattern(doc, `${card.schoolName}-${card.identifier}`, x + 65, y + 25);
  });

  doc.save(fileName);
}
