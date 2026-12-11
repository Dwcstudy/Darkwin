"use strict";

function sanitizePdfText(value) {
  return String(value || "")
    .normalize("NFKD")
    .replace(/[^\x20-\x7E]/g, (character) => {
      const replacements = {
        "\u2013": "-", "\u2014": "-", "\u2018": "'", "\u2019": "'",
        "\u201c": '"', "\u201d": '"', "\u2022": "-", "\u2192": ">"
      };
      return replacements[character] || "?";
    })
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapPdfLine(value, limit) {
  const words = sanitizePdfText(value).split(/\s+/);
  const lines = [];
  let current = "";

  words.forEach((word) => {
    if ((current + " " + word).trim().length <= limit) {
      current = (current + " " + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  });
  if (current) lines.push(current);
  return lines;
}

function createPdf(title, subjectName) {
  const lineLimit = 92;
  const lines = [
    title,
    "Dr. Sudhanshu Kumar",
    `${subjectName} - Advanced Notes - NEET Preparation`,
    ""
  ];

  const noteCards = document.querySelectorAll(".note-card");
  if (noteCards.length) {
    noteCards.forEach((card, index) => {
    const heading = card.querySelector(".note-heading h2");
    const subheading = card.querySelector("h3");
    const paragraph = card.querySelector(":scope > p");
    const formula = card.querySelector(".formula-box");
    const points = card.querySelectorAll(".note-points li");

    lines.push(`${String(index + 1).padStart(2, "0")}. ${heading ? heading.textContent : ""}`);
    lines.push(subheading ? subheading.textContent : "");
    if (paragraph) lines.push(...wrapPdfLine(paragraph.textContent, lineLimit));
    if (formula) {
      lines.push("Key Formula:");
      lines.push(...wrapPdfLine(formula.textContent.replace(/\s+/g, " ").trim(), lineLimit));
    }
    points.forEach((point) => {
      lines.push(...wrapPdfLine("- " + point.textContent, lineLimit));
    });
      lines.push("");
    });
  } else {
    const noteHeader = document.querySelector(".note-header");
    const noteBody = document.querySelector(".note-content");
    const quickCards = document.querySelectorAll(".quick-card");
    if (noteHeader) {
      lines.push(...wrapPdfLine(noteHeader.textContent.replace(/\s+/g, " ").trim(), lineLimit));
      lines.push("");
    }
    if (noteBody) {
      lines.push(...wrapPdfLine(noteBody.textContent.replace(/\s+/g, " ").trim(), lineLimit));
      lines.push("");
    }
    quickCards.forEach((card) => {
      lines.push(...wrapPdfLine(card.textContent.replace(/\s+/g, " ").trim(), lineLimit));
    });
  }

  const pageLines = [];
  const perPage = 43;
  for (let index = 0; index < lines.length; index += perPage) {
    pageLines.push(lines.slice(index, index + perPage));
  }
  if (!pageLines.length) pageLines.push([title]);

  const objects = [];
  const pageObjectIds = [];
  const fontObjectId = 3;
  const contentObjectIds = [];

  for (let pageIndex = 0; pageIndex < pageLines.length; pageIndex += 1) {
    const content = [];
    content.push("BT");
    content.push("/F1 16 Tf");
    content.push("50 790 Td");

    pageLines[pageIndex].forEach((line, lineIndex) => {
      const isTitle = pageIndex === 0 && lineIndex === 0;
      const fontSize = isTitle ? 16 : (lineIndex < 3 && pageIndex === 0 ? 11 : 10);
      content.push(`/F1 ${fontSize} Tf`);
      content.push(`50 ${790 - lineIndex * 17} Td`);
      content.push(`(${sanitizePdfText(line)}) Tj`);
    });

    content.push("ET");
    contentObjectIds.push(pageIndex * 2 + 4);
  }

  objects[1] = "<< /Type /Catalog /Pages 2 0 R >>";
  objects[2] = "";
  objects[fontObjectId] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>";

  pageObjectIds.push(...pageLines.map((_, index) => 5 + index * 2));
  pageLines.forEach((_, index) => {
    const contentId = contentObjectIds[index];
    const pageId = pageObjectIds[index];
    const stream = contentCommands(pageLines[index]);
    objects[contentId] = `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`;
    objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontObjectId} 0 R >> >> /Contents ${contentId} 0 R >>`;
  });

  objects[2] = `<< /Type /Pages /Kids [${pageObjectIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageObjectIds.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  for (let objectId = 1; objectId < objects.length; objectId += 1) {
    if (!objects[objectId]) continue;
    offsets[objectId] = pdf.length;
    pdf += `${objectId} 0 obj\n${objects[objectId]}\nendobj\n`;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length}\n`;
  pdf += "0000000000 65535 f \n";
  for (let objectId = 1; objectId < objects.length; objectId += 1) {
    const offset = offsets[objectId] || 0;
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}

function contentCommands(pageLines) {
  const content = ["BT", "/F1 10 Tf"];
  pageLines.forEach((line, lineIndex) => {
    const isTitle = lineIndex === 0;
    const fontSize = isTitle ? 16 : (lineIndex < 3 ? 11 : 10);
    content.push(`/F1 ${fontSize} Tf`);
    content.push(`1 0 0 1 50 ${790 - lineIndex * 17} Tm`);
    content.push(`(${sanitizePdfText(line)}) Tj`);
  });
  content.push("ET");
  return content.join("\n");
}

document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "p") {
    event.preventDefault();
  }
});

document.querySelectorAll("[data-download-notes]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.disabled) return;

    const label = button.querySelector("span");
    const icon = button.querySelector("i");
    const originalLabel = "Download PDF";
    const originalIcon = icon ? icon.textContent : "";

    button.disabled = true;
    if (icon) {
      icon.textContent = "";
      icon.classList.add("gold-circle-loader");
    }
    if (label) label.textContent = "Downloading...";

    window.setTimeout(() => {
      const pdfTitle = button.dataset.downloadNotes || "Advanced Notes";
      const subjectName = pdfTitle.replace(" Advanced Notes", "");
      const pdfBlob = createPdf(pdfTitle, subjectName);
      const pdfUrl = URL.createObjectURL(pdfBlob);
      document.title = `${pdfTitle} | Dr. Sudhanshu Kumar`;

      window.open(pdfUrl, "_blank", "noopener,noreferrer");

      const downloadLink = document.createElement("a");
      downloadLink.href = pdfUrl;
      downloadLink.download = `${subjectName.toLowerCase().replace(/\s+/g, "-")}-advanced-notes.pdf`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();

      window.setTimeout(() => URL.revokeObjectURL(pdfUrl), 10000);
      button.disabled = false;
      if (icon) {
        icon.textContent = originalIcon;
        icon.classList.remove("gold-circle-loader");
      }
      if (label) label.textContent = originalLabel;
    }, 3000);
  });
});
