import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportInquiriesPDF = (inquiries = []) => {
  if (!inquiries.length) {
    alert("No inquiries available to export.");
    return;
  }

  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  // Report heading
  doc.setFontSize(20);
  doc.text("ALLDMARKETING", 14, 18);

  doc.setFontSize(12);
  doc.text("Customer Inquiries Report", 14, 27);

  doc.setFontSize(9);
  doc.text(
    `Generated: ${new Date().toLocaleString()}`,
    14,
    34
  );

  // Inquiry table
  autoTable(doc, {
    startY: 40,
    head: [[
      "Name",
      "Email",
      "Phone",
      "Service",
      "Status",
      "Date",
    ]],
    body: inquiries.map((item) => [
      item.name || "-",
      item.email || "-",
      item.phone || "-",
      item.service || "-",
      item.status || "New",
      item.createdAt
        ? new Date(item.createdAt).toLocaleDateString()
        : "-",
    ]),
    theme: "grid",
    styles: {
      fontSize: 8,
      cellPadding: 3,
      overflow: "linebreak",
    },
    headStyles: {
      fillColor: [25, 35, 65],
      textColor: 255,
      fontStyle: "bold",
    },
    alternateRowStyles: {
      fillColor: [245, 247, 250],
    },
  });

  // Footer
  const pageCount = doc.internal.getNumberOfPages();

  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.text(
      `Page ${i} of ${pageCount}`,
      270,
      200,
      { align: "right" }
    );
  }

  doc.save("ALLDMARKETING-Inquiries-Report.pdf");
};