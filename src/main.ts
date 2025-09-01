import { signPdf, enableDrawing } from "./pdfSigner";

const input = document.getElementById("pdfInput") as HTMLInputElement;
const signButton = document.getElementById("signBtn") as HTMLButtonElement;
const clearButton = document.getElementById("clearBtn") as HTMLButtonElement;
const canvas = document.getElementById("signature-canvas") as HTMLCanvasElement;
const uploadedCheck = document.getElementById(
  "uploadedCheck"
) as HTMLDivElement;
const uploadArea = document.getElementById("uploadArea")!;
const uploadText = document.getElementById("uploadText")!;

enableDrawing(canvas);

let pdfBytes: Uint8Array | null = null;
const originalText = uploadText.textContent;
// Load PDF
input.addEventListener("change", async (e: Event) => {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (file) {
    pdfBytes = new Uint8Array(await file.arrayBuffer());
    console.log("PDF loaded:", file.name, pdfBytes);

    // Show uploaded animation
    uploadArea.classList.add("uploaded");
    uploadedCheck.classList.add("show");
    uploadText.textContent = "";

    setTimeout(() => {
      uploadedCheck.classList.remove("show");
      uploadArea.classList.remove("uploaded");
      uploadText.textContent = originalText;
    }, 1500);
  }
});

// Sign PDF
signButton.addEventListener("click", async () => {
  if (!pdfBytes) {
    alert("Please upload a PDF first.");
    return;
  }
  await signPdf(canvas, pdfBytes);
});

// Clear signature
clearButton.addEventListener("click", () => {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
