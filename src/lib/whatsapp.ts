import { SITE } from "../config/site";
import { CartItem } from "../types/store";
import { formatUGX } from "./format";

export function waLink(text: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function productWhatsAppText(params: {
  name: string;
  size: string;
  color: string;
  qty: number;
  url: string;
}): string {
  return [
    `Hello ${SITE.name}! I would like to inquire about / order:`,
    `- Item: ${params.name}`,
    `- Size / Age: ${params.size}`,
    params.color ? `- Colour: ${params.color}` : null,
    `- Quantity: ${params.qty}`,
    `Link: ${params.url}`,
  ]
    .filter(Boolean)
    .join("\n");
}

export function cartWhatsAppText(items: CartItem[], subtotal: number): string {
  const lines = items.map(
    (item, idx) =>
      `${idx + 1}) ${item.name} | ${item.size}${item.color ? ` (${item.color})` : ""} | x${item.qty} — ${formatUGX(
        item.unitPrice * item.qty
      )}`
  );
  return [
    `Hello ${SITE.name}! I would like to place an order:`,
    ...lines,
    `Estimated Subtotal (Demo Pricing): ${formatUGX(subtotal)}`,
  ].join("\n");
}
