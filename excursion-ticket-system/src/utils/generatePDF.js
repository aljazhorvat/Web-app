
import {
    PDFDocument,
    StandardFonts,
    rgb
} from "pdf-lib";

export async function generatePDF(booking) {
    // 1. Load the original PDF template
    const response = await fetch(
        "/templates/ticket-template.pdf"
    );
    if (!response.ok) {
        throw new Error("Could not load PDF template");
    }

    // 2. Convert the PDF into binary data
    const existingPdfBytes = await response.arrayBuffer();

    // 3. Load the PDF using pdf-lib
    const pdfDoc = await PDFDocument.load(existingPdfBytes);

    // 4. Get all pages
    const pages = pdfDoc.getPages();

    // 5. Select the first page
    const firstPage = pages[0];

    const { width, height } = firstPage.getSize();

    const font = await pdfDoc.embedFont(
        StandardFonts.HelveticaBold
    );

    firstPage.drawRectangle({
        x: 350,
        y: 250,
        width: 300,
        height: 200,
        color: rgb(1, 1, 1)
    });

    firstPage.drawText(booking.customerName, {
        x: 390,
        y: 548,
        size: 14,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(booking.customerSurname, {
        x: 390,
        y: 526,
        size: 14,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(booking.customerEmail, {
        x: 390,
        y: 504,
        size: 14,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(booking.customerPhone, {
        x: 390,
        y: 482,
        size: 14,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(booking.ticketNumber, {
        x: 460,
        y: 699,
        size: 12,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(String(booking.totalPrice) + " €", {
        x: 480,
        y: 656,
        size: 14,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(String(booking.deposit) + " €", {
        x: 480,
        y: 634,
        size: 14,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(String(booking.remainingPayment) + " €", {
        x: 480,
        y: 612,
        size: 14,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(booking.excursion, {
        x: 200,
        y: 417,
        size: 13,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(booking.excursionDate, {
        x: 200,
        y: 375,
        size: 14,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(booking.departureTime, {
        x: 200,
        y: 329,
        size: 14,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(booking.location, {
        x: 200,
        y: 288,
        size: 13,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(String(booking.participants), {
        x: 200,
        y: 245,
        size: 15,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(booking.notes, {
        x: 200,
        y: 208,
        size: 14,
        font: font,
        color: rgb(0, 0, 0)
    });

    // 1. Save the PDF
    const pdfBytes = await pdfDoc.save();

    // 2. Turn the PDF bytes into a file
    const blob = new Blob([pdfBytes], {
        type: "application/pdf"
    });

    // 3. Create a temporary URL
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = `ticket-${booking.ticketNumber}.pdf`

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => {
        URL.revokeObjectURL(url);
    }, 1000);

}
