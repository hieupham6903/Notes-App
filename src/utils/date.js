export function formatToday() {
  const now = new Date();
  return now.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
