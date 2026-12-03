import { ComingSoonSignup } from "../types/store";

export function downloadSignupsCsv(signups: ComingSoonSignup[]): void {
  const headers = ["ID", "Date", "Name", "Contact", "Age Interests", "Collection"];
  const rows = signups.map((s) => [
    s.id,
    new Date(s.createdAt).toISOString(),
    s.name,
    s.contact,
    s.interests.join("; "),
    s.teaserTitle,
  ]);

  const escapeCell = (val: string) => `"${val.replace(/"/g, '""')}"`;
  const csv = [headers, ...rows]
    .map((row) => row.map((cell) => escapeCell(String(cell))).join(","))
    .join("\n");

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `amani-kids-hub-signups-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
