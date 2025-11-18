export function formatDisplayDate(inputDate) {
  const date = inputDate ? new Date(inputDate) : new Date();
  return date.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
