import type { Order, SiteSettings } from '../types';
import { formatDate, inr, inrPlain } from './asset';

/** Builds a printable GST invoice and downloads it as a self-contained HTML file. */
export function downloadInvoice(order: Order, settings: SiteSettings): void {
  const c = order.customer;
  const date = formatDate(order.createdAt);
  const rows = order.items
    .map(
      (item, index) => `
        <tr>
          <td>${index + 1}</td>
          <td><strong>${escapeHtml(item.name)}</strong><br><span class="muted">${escapeHtml(item.variantLabel)} · SKU ${escapeHtml(item.sku)}</span></td>
          <td>${escapeHtml(item.hsn)}</td>
          <td class="num">${item.qty}</td>
          <td class="num">${inr(item.price)}</td>
          <td class="num">${inr(item.price * item.qty)}</td>
        </tr>`,
    )
    .join('');

  const taxRows = order.tax.intraState
    ? `<tr><td>CGST @ 9%</td><td class="num">${inr(Math.round(order.tax.cgst))}</td></tr>
       <tr><td>SGST @ 9%</td><td class="num">${inr(Math.round(order.tax.sgst))}</td></tr>`
    : `<tr><td>IGST @ 18%</td><td class="num">${inr(Math.round(order.tax.igst))}</td></tr>`;

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Tax Invoice ${order.id} — GREEN PLUM</title>
<style>
  @page { size: A4; margin: 18mm; }
  * { box-sizing: border-box; }
  body { font-family: Arial, Helvetica, sans-serif; color: #202321; margin: 0; padding: 32px; font-size: 13px; line-height: 1.5; }
  .top { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #14352A; padding-bottom: 18px; }
  .brand { font-family: Georgia, 'Times New Roman', serif; font-size: 30px; letter-spacing: 4px; color: #14352A; margin: 0; }
  .tag { font-size: 10px; letter-spacing: 2.4px; text-transform: uppercase; color: #8c6f3e; margin-top: 4px; }
  h1 { font-size: 18px; margin: 0 0 4px; letter-spacing: 1px; text-transform: uppercase; color: #14352A; }
  .right { text-align: right; }
  .muted { color: #6c6f6a; font-size: 11px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin: 24px 0; }
  .box { border: 1px solid #ddd6c9; padding: 14px 16px; }
  .box h3 { margin: 0 0 6px; font-size: 10px; letter-spacing: 1.8px; text-transform: uppercase; color: #8c6f3e; }
  table { width: 100%; border-collapse: collapse; margin-top: 8px; }
  th { background: #14352A; color: #fff; text-align: left; padding: 9px 10px; font-size: 10px; letter-spacing: 1px; text-transform: uppercase; font-weight: 600; }
  td { padding: 10px; border-bottom: 1px solid #e8e2d7; vertical-align: top; }
  .num { text-align: right; white-space: nowrap; }
  .totals { margin-left: auto; width: 320px; margin-top: 16px; }
  .totals td { border-bottom: none; padding: 5px 0; }
  .totals tr.grand td { border-top: 2px solid #14352A; padding-top: 10px; font-weight: bold; font-size: 15px; color: #14352A; }
  .note { margin-top: 28px; font-size: 11px; color: #6c6f6a; border-top: 1px solid #e8e2d7; padding-top: 12px; }
  .print { margin-top: 24px; }
  @media print { .print { display: none; } body { padding: 0; } }
</style></head>
<body>
  <div class="top">
    <div>
      <div class="brand">GREEN PLUM</div>
      <div class="tag">Premium Triply Stainless Steel Cookware</div>
      <div class="muted" style="margin-top:10px">Green Plum · ${escapeHtml(settings.supportEmail)} · ${escapeHtml(settings.supportHours)}</div>
      ${settings.sellerGstin ? `<div class="muted">GSTIN: ${escapeHtml(settings.sellerGstin)}</div>` : ''}
    </div>
    <div class="right">
      <h1>Tax Invoice</h1>
      <div class="muted">Invoice No: GP/INV/${escapeHtml(order.id.replace('GP-', ''))}</div>
      <div class="muted">Order No: ${escapeHtml(order.id)}</div>
      <div class="muted">Invoice Date: ${date}</div>
      <div class="muted">Place of Supply: ${escapeHtml(c.state)}</div>
    </div>
  </div>

  <div class="grid">
    <div class="box">
      <h3>Billed &amp; shipped to</h3>
      <strong>${escapeHtml(c.name)}</strong><br>
      ${escapeHtml(c.address)}${c.landmark ? `, ${escapeHtml(c.landmark)}` : ''}<br>
      ${escapeHtml(c.city)}, ${escapeHtml(c.state)} — ${escapeHtml(c.pin)}<br>
      Phone: ${escapeHtml(c.phone)} · Email: ${escapeHtml(c.email)}
      ${c.gstin ? `<br>Customer GSTIN: ${escapeHtml(c.gstin)}` : ''}
    </div>
    <div class="box">
      <h3>Order summary</h3>
      Order ID: ${escapeHtml(order.id)}<br>
      Payment method: ${escapeHtml(paymentLabel(order.paymentMethod))}<br>
      Payment status: ${escapeHtml(order.paymentStatus)}${order.paymentId ? `<br>Payment reference: ${escapeHtml(order.paymentId)}` : ''}<br>
      Order status: ${escapeHtml(order.status)}
    </div>
  </div>

  <table>
    <thead><tr><th>#</th><th>Description</th><th>HSN</th><th class="num">Qty</th><th class="num">Rate</th><th class="num">Amount</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>

  <table class="totals">
    <tr><td>Merchandise value (incl. GST)</td><td class="num">${inr(order.subtotal)}</td></tr>
    ${order.discount ? `<tr><td>Discount${order.discountCode ? ` (${escapeHtml(order.discountCode)})` : ''}</td><td class="num">− ${inr(order.discount)}</td></tr>` : ''}
    <tr><td>Shipping</td><td class="num">${order.shipping ? inr(order.shipping) : 'Complimentary'}</td></tr>
    ${order.codFee ? `<tr><td>COD handling fee</td><td class="num">${inr(order.codFee)}</td></tr>` : ''}
    <tr class="grand"><td>Total</td><td class="num">${inr(order.total)}</td></tr>
  </table>

  <table style="width:320px; float:right; margin-top:6px">
    <tbody>
      <tr><td>Taxable value</td><td class="num">₹${inrPlain(order.tax.taxableValue)}</td></tr>
      ${taxRows}
      <tr><td><strong>Total tax included</strong></td><td class="num"><strong>₹${inrPlain(order.tax.gst)}</strong></td></tr>
    </tbody>
  </table>
  <div style="clear:both"></div>

  <div class="note">
    All prices are in Indian Rupees (INR) and inclusive of GST. HSN 7323. Tax is computed on the total order value including shipping and COD fee. This is a computer-generated invoice.${order.paymentMode === 'demo' ? ' This order was placed in preview mode and no payment was collected.' : ''}
  </div>
  <button class="print" onclick="window.print()" style="background:#14352A;color:#fff;border:0;padding:10px 20px;border-radius:99px;cursor:pointer;letter-spacing:1px;font-size:12px">PRINT / SAVE AS PDF</button>
</body></html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `green-plum-invoice-${order.id}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function paymentLabel(method: string): string {
  switch (method) {
    case 'upi':
      return 'UPI';
    case 'card':
      return 'Credit / Debit Card';
    case 'netbanking':
      return 'Net Banking';
    case 'cod':
      return 'Cash on Delivery';
    default:
      return method;
  }
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
