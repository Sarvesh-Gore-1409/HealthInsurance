import PDFDocument from 'pdfkit';

export const generatePDF = (data, res) => {
  const doc = new PDFDocument();
  
  // Pipe the PDF directly to the Express response
  doc.pipe(res);
  
  doc.fontSize(20).text('Medical Pre-Authorization Form', { align: 'center' });
  doc.moveDown();
  
  doc.fontSize(14).text(`Patient Name: ${data.patientName || 'N/A'}`);
  doc.text(`Diagnosis: ${data.diagnosis || 'N/A'}`);
  doc.text(`Treatment Plan: ${data.treatment || 'N/A'}`);
  doc.text(`Insurance Provider: ${data.insuranceProvider || 'N/A'}`);
  doc.text(`Status: ${data.status || 'N/A'}`);
  
  doc.end();
};
