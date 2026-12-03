import { ORDER_TIMING } from "../config/site";
import { Order, OrderMethod, OrderStatus } from "../types/store";

const CHARS = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";

export function generateOrderId(): string {
  let code = "";
  for (let i = 0; i < 6; i += 1) {
    code += CHARS[Math.floor(Math.random() * CHARS.length)];
  }
  return `AKH-${code}`;
}

export interface TimelineStepDef {
  status: OrderStatus;
  label: string;
  description: string;
  offsetSec: number;
  colorVar: string;
}

export function getTimelineSteps(method: OrderMethod, speed = 1): TimelineStepDef[] {
  const factor = Math.max(0.25, speed);
  if (method === "pickup") {
    return [
      {
        status: "placed",
        label: "Order Placed",
        description: "Received at Amani Kids Hub",
        offsetSec: ORDER_TIMING.placedAtSec / factor,
        colorVar: "var(--mustard)",
      },
      {
        status: "packed",
        label: "Packed & Checked",
        description: "Folded and gift-wrapped at Shop A13",
        offsetSec: ORDER_TIMING.packedAtSec / factor,
        colorVar: "var(--blue)",
      },
      {
        status: "ready_for_pickup",
        label: "Ready for Pick Up",
        description: "Waiting at NSA Mall, Shop A13",
        offsetSec: ORDER_TIMING.outOrReadyAtSec / factor,
        colorVar: "var(--green)",
      },
    ];
  }

  return [
    {
      status: "placed",
      label: "Order Placed",
      description: "Received at Amani Kids Hub",
      offsetSec: ORDER_TIMING.placedAtSec / factor,
      colorVar: "var(--mustard)",
    },
    {
      status: "packed",
      label: "Packed & Checked",
      description: "Carefully prepared at Shop A13",
      offsetSec: ORDER_TIMING.packedAtSec / factor,
      colorVar: "var(--blue)",
    },
    {
      status: "out_for_delivery",
      label: "Out for Delivery",
      description: "Rider en route to your zone",
      offsetSec: ORDER_TIMING.outOrReadyAtSec / factor,
      colorVar: "var(--pink)",
    },
    {
      status: "delivered",
      label: "Delivered",
      description: "Handed over safely",
      offsetSec: ORDER_TIMING.deliveredAtSec / factor,
      colorVar: "var(--green)",
    },
  ];
}

export function getOrderStatus(
  order: Order,
  speed = 1,
  now = Date.now()
): OrderStatus {
  if (order.manualStatus) {
    return order.manualStatus;
  }
  const steps = getTimelineSteps(order.method, speed);
  const elapsedSec = Math.max(0, (now - order.createdAt) / 1000);
  let current = steps[0].status;
  for (const step of steps) {
    if (elapsedSec >= step.offsetSec) {
      current = step.status;
    }
  }
  return current;
}

export function formatStatusLabel(status: OrderStatus): string {
  switch (status) {
    case "placed":
      return "Order Placed";
    case "packed":
      return "Packed";
    case "out_for_delivery":
      return "Out for Delivery";
    case "delivered":
      return "Delivered";
    case "ready_for_pickup":
      return "Ready for Pick Up";
  }
}
