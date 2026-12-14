import {
    PDFDocument,
    StandardFonts,
    rgb
} from "pdf-lib";

async function loadExcursionImage(pdfDoc, imageName) {
    const imagePath = `/excursion-pictures/${encodeURIComponent(imageName)}`;

    // First, try to load the WEBP image
    let response = await fetch(`${imagePath}.webp`);

    if (response.ok && response.headers.get("content-type")?.startsWith("image/")) {
        try {
            const imageBlob = await response.blob();
            const bitmap = await createImageBitmap(imageBlob);

            const canvas = document.createElement("canvas");
            canvas.width = bitmap.width;
            canvas.height = bitmap.height;

            const context = canvas.getContext("2d");
            context.drawImage(bitmap, 0, 0);
            bitmap.close();

            const pngBlob = await new Promise(resolve => {
                canvas.toBlob(resolve, "image/png");
            });

            if (!pngBlob) {
                throw new Error("Could not convert WEBP image to PNG.");
            }

            const pngBytes = await pngBlob.arrayBuffer();
            return await pdfDoc.embedPng(pngBytes);

        } catch (error) {
            console.warn("WEBP image could not be processed. Trying PNG instead.", error);
        }
    }

    // If WEBP is missing or cannot be decoded, try PNG
    response = await fetch(`${imagePath}.png`);

    if (response.ok && response.headers.get("content-type")?.startsWith("image/")) {
        const pngBytes = await response.arrayBuffer();
        return await pdfDoc.embedPng(pngBytes);
    }

    throw new Error(`Could not load a valid WEBP or PNG image for: ${imageName}`);
}


function removeSpecialCharacters(text) {
    return String(text ?? "")
        .replace(/č/g, "c")
        .replace(/Č/g, "C")
        .replace(/š/g, "s")
        .replace(/Š/g, "S")
        .replace(/ž/g, "z")
        .replace(/Ž/g, "Z");
}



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

    let fontSize = 13;

    if (booking.location.length > 35) {
        fontSize = 12; // Smaller size for long text
    }
    

    firstPage.drawRectangle({
        x: 350,
        y: 250,
        width: 300,
        height: 200,
        color: rgb(1, 1, 1)
    });

    const excursionImage = await loadExcursionImage(
        pdfDoc,
        booking.excursionImageName
    );

    const imageDimensions = excursionImage.scaleToFit(230, 150);

    firstPage.drawImage(excursionImage, {
        x: 320,
        y: 100,
        width: imageDimensions.width,
        height: imageDimensions.height
    });

    firstPage.drawText(removeSpecialCharacters(booking.customerName), {
        x: 390,
        y: 548,
        size: 14,
        font: font,
        color: rgb(0, 0, 0)
    });

    firstPage.drawText(removeSpecialCharacters(booking.customerSurname), {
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

    firstPage.drawText(booking.excursionImageName, {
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

    firstPage.drawText(removeSpecialCharacters(booking.location), {
        x: 200,
        y: 288,
        size: fontSize,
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

    firstPage.drawText(removeSpecialCharacters(booking.notes), {
        x: 60,
        y: 180,
        size: 14,
        font: font,
        color: rgb(0, 0, 0),
        maxWidth: 250,
        lineHeight:16,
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
