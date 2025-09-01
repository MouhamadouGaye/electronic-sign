// import { PDFDocument } from "pdf-lib";

// export interface Point {
//   x: number;
//   y: number;
// }

// // Capture the canvas signature and apply it to a PDF
// export async function signPdf(
//   signatureCanvas: HTMLCanvasElement,
//   pdfBytes: Uint8Array
// ) {
//   // 1️⃣ Get signature from canvas
//   const signatureDataUrl = signatureCanvas.toDataURL("image/png");
//   if (!signatureDataUrl.includes("data:image/png")) {
//     console.error("Signature not captured!");
//     return;
//   }

//   // 2️⃣ Load PDF
//   const pdfDoc = await PDFDocument.load(pdfBytes);

//   // 3️⃣ Embed signature image
//   const pngImage = await pdfDoc.embedPng(signatureDataUrl);

//   // 4️⃣ Choose first page
//   const page = pdfDoc.getPages()[0];
//   const { width } = page.getSize();

//   // Scale image
//   const pngDims = pngImage.scale(0.3);

//   // 5️⃣ Paste it bottom-right
//   page.drawImage(pngImage, {
//     x: width - pngDims.width - 50,
//     y: 50,
//     width: pngDims.width,
//     height: pngDims.height,
//   });

//   // 6️⃣ Save & download
//   const signedPdfBytes = await pdfDoc.save();
//   //   const blob = new Blob([signedPdfBytes], { type: "application/pdf" });

//   const blob = new Blob([new Uint8Array(signedPdfBytes)], {
//     type: "application/pdf",
//   });

//   const link = document.createElement("a");
//   link.href = URL.createObjectURL(blob);
//   link.download = "signed.pdf";
//   link.click();
// }

// // Enable smooth drawing on canvas
// export function enableDrawing(canvas: HTMLCanvasElement) {
//   const ctx = canvas.getContext("2d")!;
//   ctx.lineWidth = 2;
//   ctx.lineCap = "round";
//   ctx.strokeStyle = "black";

//   let drawing = false;

//   canvas.addEventListener("mousedown", () => (drawing = true));
//   canvas.addEventListener("mouseup", () => {
//     drawing = false;
//     ctx.beginPath();
//   });
//   canvas.addEventListener("mouseout", () => {
//     drawing = false;
//     ctx.beginPath();
//   });
//   canvas.addEventListener("mousemove", (e) => {
//     if (!drawing) return;
//     ctx.lineTo(e.offsetX, e.offsetY);
//     ctx.stroke();
//     ctx.beginPath();
//     ctx.moveTo(e.offsetX, e.offsetY);
//   });
// }

import { PDFDocument } from "pdf-lib";

// Capture the canvas signature and apply it to a PDF
export async function signPdf(
  signatureCanvas: HTMLCanvasElement,
  pdfBytes: Uint8Array
) {
  const signatureDataUrl = signatureCanvas.toDataURL("image/png");

  if (!signatureDataUrl.includes("data:image/png")) {
    console.error("Signature not captured!");
    return;
  }

  const pdfDoc = await PDFDocument.load(pdfBytes);
  const pngImage = await pdfDoc.embedPng(signatureDataUrl);

  const page = pdfDoc.getPages()[0];
  const { width } = page.getSize();

  const pngDims = pngImage.scale(0.3);

  page.drawImage(pngImage, {
    x: width - pngDims.width - 50,
    y: 50,
    width: pngDims.width,
    height: pngDims.height,
  });

  const signedPdfBytes = await pdfDoc.save();
  //   const blob = new Blob([signedPdfBytes], { type: "application/pdf" });
  const blob = new Blob([new Uint8Array(signedPdfBytes)], {
    type: "application/pdf",
  });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "signed.pdf";
  link.click();
}

// Enable smooth drawing on canvas
export function enableDrawing(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.strokeStyle = "black";

  let drawing = false;

  canvas.addEventListener("mousedown", () => (drawing = true));
  canvas.addEventListener("mouseup", () => {
    drawing = false;
    ctx.beginPath();
  });
  canvas.addEventListener("mouseout", () => {
    drawing = false;
    ctx.beginPath();
  });
  canvas.addEventListener("mousemove", (e) => {
    if (!drawing) return;
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
  });
}
