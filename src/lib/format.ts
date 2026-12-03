export function formatUGX(amount: number): string {
  return `UGX ${Math.round(amount).toLocaleString("en-US")}`;
}

export function formatDateTime(timestamp: number): string {
  return new Intl.DateTimeFormat("en-UG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(timestamp));
}

export function formatTimeOnly(timestamp: number): string {
  return new Intl.DateTimeFormat("en-UG", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(timestamp));
}
