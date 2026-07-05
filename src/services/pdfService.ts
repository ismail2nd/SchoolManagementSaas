export interface PdfDocumentInput {
  title: string;
  lines: string[];
  fileName: string;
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
