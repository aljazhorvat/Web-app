
import { PDFDocument } from "pdf-lib";

export async function generatePDF(booking) {
    // 1. Load the original PDF template
    const response = await fetch(
        "/templates/ticket-template.pdf"
    );

    // 2. Convert the PDF into binary data
    const existingPdfBytes = await response.arrayBuffer();

    // 3. Load the PDF using pdf-lib
    const pdfDoc = await PDFDocument.load(existingPdfBytes);

    // 4. Get all pages
    const pages = pdfDoc.getPages();

    // 5. Select the first page
    const firstPage = pages[0];

    const { width, height } = firstPage.getSize();

    console.log("PDF width:", width);
    console.log("PDF height:", height);

    console.log("PDF loaded successfully!");
    console.log("Booking information:", booking);
    console.log("Number of pages:", pages.length);

    return pdfDoc;
}
