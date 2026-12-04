
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const exportAnalyticsPDF = (analytics) => {
  if (!analytics) {
    alert("Analytics data is not available.");
    return;
  }

  const doc = new jsPDF();

  doc.setFontSize(20);
  doc.text("ALLDMARKETING", 14, 20);

  doc.setFontSize(14);
  doc.text("Business Analytics Report", 14, 30);

  doc.setFontSize(9);
  doc.text(
    `Generated: ${new Date().toLocaleString("en-IN")}`,
    14,
    38
  );

  autoTable(doc, {
    startY: 48,
    head: [["Metric", "Total"]],
    body: [
      ["Total Inquiries", analytics.total ?? 0],
      ["New Inquiries", analytics.newInquiries ?? 0],
      ["Contacted", analytics.contacted ?? 0],
      ["In Progress", analytics.inProgress ?? 0],
      ["Completed", analytics.completed ?? 0],
    ],
  });

  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    head: [["Month", "Inquiries"]],
    body: (analytics.monthlyData || []).map((item) => [
      item.month || "-",
      item.count ?? 0,
    ]),
  });

  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    head: [["Service", "Inquiries"]],
    body: (analytics.serviceData || []).map((item) => [
      item.service || "Other",
      item.count ?? 0,
    ]),
  });

  doc.save("ALLDMARKETING-Analytics-Report.pdf");
};
