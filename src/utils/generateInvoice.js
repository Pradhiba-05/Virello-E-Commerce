import jsPDF from "jspdf";

export function generateInvoice(orderData) {

  const doc = new jsPDF();

  const gst = orderData.total * 0.18;
  const grandTotal = orderData.total + gst;

  let y = 20;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("VIRELLO", 105, y, { align: "center" });

  y += 10;

  doc.setFontSize(16);
  doc.text("OFFICIAL INVOICE", 105, y, { align: "center" });

  y += 15;

  doc.setFontSize(12);

  doc.text(`Order ID : ${orderData.orderId}`, 20, y);
  y += 8;

  doc.text(`Customer : ${orderData.name}`, 20, y);
  y += 8;

  doc.text(`Email : ${orderData.email}`, 20, y);
  y += 8;

  doc.text(`Phone : ${orderData.phone}`, 20, y);
  y += 8;

  doc.text(`Payment : ${orderData.payment}`, 20, y);

  y += 15;

  doc.line(20, y, 190, y);

  y += 10;

  doc.setFont("helvetica", "bold");

  doc.text("Product", 20, y);
  doc.text("Price", 170, y);

  y += 8;

  doc.setFont("helvetica", "normal");

  orderData.cart.forEach((item) => {

    doc.text(item.title.substring(0, 45), 20, y);

    doc.text(
      `Rs. ${Math.round(item.price * 86).toLocaleString("en-IN")}`,
      170,
      y,
      { align: "right" }
    );

    y += 10;

  });

  doc.line(20, y, 190, y);

  y += 10;

  doc.text(
    `Subtotal : Rs. ${Math.round(orderData.total).toLocaleString("en-IN")}`,
    20,
    y
  );

  y += 8;

  doc.text(
    `GST (18%) : Rs. ${Math.round(gst).toLocaleString("en-IN")}`,
    20,
    y
  );

  y += 8;

  doc.setFont("helvetica", "bold");

  doc.text(
    `Grand Total : Rs. ${Math.round(grandTotal).toLocaleString("en-IN")}`,
    20,
    y
  );

  y += 20;

  doc.setFontSize(14);

  doc.text("Thank You For Shopping!", 105, y, {
    align: "center",
  });

  y += 10;

  doc.setFontSize(12);

  doc.text("Visit Again ❤️", 105, y, {
    align: "center",
  });

  doc.save(`Invoice_${orderData.orderId}.pdf`);

}