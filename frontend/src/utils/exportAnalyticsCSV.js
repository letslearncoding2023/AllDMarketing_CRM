
export const exportAnalyticsCSV = (analytics) => {
  if (!analytics) {
    alert("Analytics data is not available.");
    return;
  }

  const rows = [
    ["ALLDMARKETING - BUSINESS ANALYTICS REPORT"],
    ["Generated At", new Date().toLocaleString("en-IN")],
    [],
    ["INQUIRY OVERVIEW"],
    ["Metric", "Count"],
    ["Total Inquiries", analytics.total ?? 0],
    ["New Inquiries", analytics.newInquiries ?? 0],
    ["Contacted", analytics.contacted ?? 0],
    ["In Progress", analytics.inProgress ?? 0],
    ["Completed", analytics.completed ?? 0],
    [],
    ["MONTHLY INQUIRY GROWTH"],
    ["Month", "Inquiries"],
    ...(analytics.monthlyData || []).map((item) => [
      item.month || "-",
      item.count ?? 0,
    ]),
    [],
    ["SERVICE PERFORMANCE"],
    ["Service", "Inquiries"],
    ...(analytics.serviceData || []).map((item) => [
      item.service || "Other",
      item.count ?? 0,
    ]),
  ];

  const csvContent = rows
    .map((row) =>
      row
        .map((value) => {
          const safeValue = String(value ?? "").replace(/"/g, '""');
          return `"${safeValue}"`;
        })
        .join(",")
    )
    .join("\r\n");

  const blob = new Blob(
    ["\uFEFF" + csvContent],
    { type: "text/csv;charset=utf-8;" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "ALLDMARKETING-Analytics-Report.csv";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};
