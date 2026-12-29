// src/lib/tableExport.ts
export type TableExportAlign = "left" | "center" | "right";

export type TableExportColumn = {
    header: string;
    width?: string;
    align?: TableExportAlign;
};

export type TableExportCell = {
    text?: string;
    html?: string;
    align?: TableExportAlign;
    bold?: boolean;
    mono?: boolean;
    nowrap?: boolean;
    asText?: boolean;
};

// export type TableExportFooterCell = {
//   colSpan: number;
//   text: string;
//   align?: TableExportAlign;
// };

export type TableExportFooterCell = {
    colSpan?: number;
    text: string;
    align?: TableExportAlign;
};

export type TableExportConfig = {
    title: string;
    filenamePrefix: string;
    periodLabel: string;
    printDate: string;
    lang: "id" | "en";
    accentColor?: string;
    orientation?: "portrait" | "landscape";
    isFiltered?: boolean;
    filteredNote?: string;
    emptyText: string;
    columns: TableExportColumn[];
    rows: TableExportCell[][];
    footerCells?: TableExportFooterCell[];
    companyName?: string;
};

export const escapeExportHtml = (str?: string | null): string =>
    String(str ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

const todaySlug = () => new Date().toISOString().split("T")[0];

export function exportTableToExcel(cfg: TableExportConfig): void {
    const companyName = cfg.companyName || "PT. BERLIAN MANDIRI PERKASA";
    const colCount = cfg.columns.length;
    const printedPrefix = cfg.lang === "en" ? "Printed on:" : "Dicetak pada:";

    const headerCells = cfg.columns
        .map(
            (c) =>
                `<th style="padding:8px; text-align:${c.align || "center"};${c.width ? ` width:${c.width};` : ""
                }">${escapeExportHtml(c.header)}</th>`
        )
        .join("");

    const bodyRows =
        cfg.rows.length === 0
            ? `<tr><td colspan="${colCount}" style="padding:12px; text-align:center;">${escapeExportHtml(
                cfg.emptyText
            )}</td></tr>`
            : cfg.rows
                .map((row) => {
                    const tds = row
                        .map((cell, i) => {
                            const align = cell.align || cfg.columns[i]?.align || "left";
                            const weight = cell.bold ? " font-weight:bold;" : "";
                            const fmt = cell.asText ? " mso-number-format:'\\@';" : "";
                            const content =
                                cell.html !== undefined
                                    ? cell.html
                                    : escapeExportHtml(cell.text ?? "-");
                            return `<td style="padding:6px; vertical-align:top; text-align:${align};${weight}${fmt}">${content}</td>`;
                        })
                        .join("");
                    return `<tr>${tds}</tr>`;
                })
                .join("");

    const footerRow = cfg.footerCells?.length
        ? `<tr style="font-weight:bold; background-color:#f1f5f9;">${cfg.footerCells
            .map(
                (fc) =>
                    // `<td colspan="${fc.colSpan}" style="padding:8px; text-align:${
                    //   fc.align || "right"
                    // };">${escapeExportHtml(fc.text)}</td>`
                    `<td colspan="${fc.colSpan ?? 1}" style="padding:8px; text-align:${fc.align || "right"
                    };">${escapeExportHtml(fc.text)}</td>`
            )
            .join("")}</tr>`
        : "";

    const filterNoteRow =
        cfg.isFiltered && cfg.filteredNote
            ? `<tr><td colspan="${colCount}" style="font-size:10px; text-align:center; color:#b45309;">${escapeExportHtml(
                cfg.filteredNote
            )}</td></tr>`
            : "";

    const html = `<html xmlns:x="urn:schemas-microsoft-com:office:excel">
<head><meta http-equiv="Content-Type" content="text/html; charset=utf-8"></head>
<body>
  <table border="0" style="font-family: Arial, sans-serif;">
    <tr><th colspan="${colCount}" style="font-size:16px; font-weight:bold; text-align:center;">${escapeExportHtml(
        companyName
    )}</th></tr>
    <tr><th colspan="${colCount}" style="font-size:13px; font-weight:bold; text-align:center;">${escapeExportHtml(
        cfg.title
    )}</th></tr>
    <tr><td colspan="${colCount}" style="font-size:11px; font-weight:bold; text-align:center;">${escapeExportHtml(
        cfg.periodLabel
    )}</td></tr>
    <tr><td colspan="${colCount}" style="font-size:10px; text-align:center;">${printedPrefix} ${escapeExportHtml(
        cfg.printDate
    )}</td></tr>
    ${filterNoteRow}
    <tr><td colspan="${colCount}"></td></tr>
  </table>
  <table border="1" style="font-family: Arial, sans-serif; font-size: 11.5px; border-collapse: collapse;">
    <thead style="background-color:#e2e8f0;"><tr>${headerCells}</tr></thead>
    <tbody>${bodyRows}${footerRow}</tbody>
  </table>
</body>
</html>`;

    const blob = new Blob(["\uFEFF", html], {
        type: "application/vnd.ms-excel;charset=utf-8",
    });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${cfg.filenamePrefix}_${todaySlug()}.xls`;
    a.click();
    window.URL.revokeObjectURL(url);
}

export function exportTableToPdf(cfg: TableExportConfig): void {
    const companyName = cfg.companyName || "PT. BERLIAN MANDIRI PERKASA";
    const accent = cfg.accentColor || "#3730a3";
    const orientation = cfg.orientation || "landscape";
    const colCount = cfg.columns.length;
    const printedPrefix = cfg.lang === "en" ? "Printed on:" : "Dicetak pada:";

    const headerCells = cfg.columns
        .map(
            (c) =>
                `<th class="${c.align || "center"}"${c.width ? ` style="width:${c.width};"` : ""
                }>${escapeExportHtml(c.header)}</th>`
        )
        .join("");

    const bodyRows =
        cfg.rows.length === 0
            ? `<tr><td colspan="${colCount}" class="center muted" style="padding:14px;">${escapeExportHtml(
                cfg.emptyText
            )}</td></tr>`
            : cfg.rows
                .map((row) => {
                    const tds = row
                        .map((cell, i) => {
                            const classes = [
                                cell.align || cfg.columns[i]?.align || "left",
                                cell.bold ? "bold" : "",
                                cell.mono ? "mono" : "",
                                cell.nowrap ? "nowrap" : "",
                            ]
                                .filter(Boolean)
                                .join(" ");
                            const content =
                                cell.html !== undefined
                                    ? cell.html
                                    : escapeExportHtml(cell.text ?? "-");
                            return `<td class="${classes}">${content}</td>`;
                        })
                        .join("");
                    return `<tr>${tds}</tr>`;
                })
                .join("");

    const footerHtml = cfg.footerCells?.length
        ? `<tfoot><tr>${cfg.footerCells
            .map(
                (fc) =>
                    // `<td colspan="${fc.colSpan}" class="${fc.align || "right"} bold">${escapeExportHtml(
                    //     fc.text
                    // )}</td>`

                    `<td colspan="${fc.colSpan ?? 1}" class="${fc.align || "right"} bold">${escapeExportHtml(
                        fc.text
                    )}</td>`
            )
            .join("")}</tr></tfoot>`
        : "";

    const filterNoteHtml =
        cfg.isFiltered && cfg.filteredNote
            ? `<div class="filter-note">${escapeExportHtml(cfg.filteredNote)}</div>`
            : "";

    const html = `<!DOCTYPE html>
<html lang="${cfg.lang}">
<head>
  <meta charset="UTF-8" />
  <title>${escapeExportHtml(cfg.title)}</title>
  <style>
    @page { size: A4 ${orientation}; margin: 12mm; }
    * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; box-sizing: border-box; }
    body { font-family: 'Helvetica', 'Arial', sans-serif; font-size: 10.5px; color: #0f172a; margin: 0; padding: 0; }
    .header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid ${accent}; padding-bottom: 8px; margin-bottom: 12px; gap: 12px; }
    .company { font-size: 16px; font-weight: bold; color: ${accent}; }
    .right-box { text-align: right; }
    .title { font-size: 13px; font-weight: bold; }
    .meta { font-size: 9.5px; color: #475569; margin-top: 2px; }
    .filter-note { margin-bottom: 10px; padding: 5px 8px; background: #fef3c7; border: 1px solid #fcd34d; color: #92400e; font-size: 9.5px; font-weight: bold; border-radius: 4px; }
    table { width: 100%; border-collapse: collapse; }
    thead { display: table-header-group; }
    tfoot { display: table-row-group; }
    tr { page-break-inside: avoid; }
    th, td { border: 1px solid #cbd5e1; padding: 5px 7px; vertical-align: top; }
    thead th { background: ${accent}; color: #ffffff; font-size: 9.5px; text-transform: uppercase; font-weight: bold; }
    tfoot td { background: #f1f5f9; font-size: 11px; padding: 7px; border-top: 2px solid ${accent}; }
    .left { text-align: left; }
    .center { text-align: center; }
    .right { text-align: right; }
    .bold { font-weight: bold; }
    .nowrap { white-space: nowrap; }
    .mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 9.5px; }
    .muted { color: #64748b; font-style: italic; }
  </style>
</head>
<body>
  <div class="header">
    <div><div class="company">${escapeExportHtml(companyName)}</div></div>
    <div class="right-box">
      <div class="title">${escapeExportHtml(cfg.title)}</div>
      <div class="meta"><strong>${escapeExportHtml(cfg.periodLabel)}</strong></div>
      <div class="meta">${printedPrefix} ${escapeExportHtml(cfg.printDate)}</div>
    </div>
  </div>
  ${filterNoteHtml}
  <table>
    <thead><tr>${headerCells}</tr></thead>
    <tbody>${bodyRows}</tbody>
    ${footerHtml}
  </table>
</body>
</html>`;

    const iframe = document.createElement("iframe");
    iframe.style.position = "fixed";
    iframe.style.right = "0";
    iframe.style.bottom = "0";
    iframe.style.width = "0";
    iframe.style.height = "0";
    iframe.style.border = "0";
    iframe.setAttribute("aria-hidden", "true");
    document.body.appendChild(iframe);

    const iframeDoc = iframe.contentWindow?.document;
    if (!iframeDoc || !iframe.contentWindow) {
        document.body.removeChild(iframe);
        return;
    }

    const prevTitle = document.title;
    document.title = `${cfg.filenamePrefix}_${todaySlug()}`;

    let cleaned = false;
    const cleanup = () => {
        if (cleaned) return;
        cleaned = true;
        document.title = prevTitle;
        if (iframe.parentNode) iframe.parentNode.removeChild(iframe);
    };

    iframeDoc.open();
    iframeDoc.write(html);
    iframeDoc.close();

    const win = iframe.contentWindow;
    win.addEventListener("afterprint", cleanup);

    setTimeout(() => {
        win.focus();
        win.print();
        setTimeout(cleanup, 60000);
    }, 150);
}