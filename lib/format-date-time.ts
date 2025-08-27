export const formatDateTime = (
  dateStr: string,
  options?: Intl.DateTimeFormatOptions
): string => {
  const date = new Date(dateStr);

  return date.toLocaleString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    ...options,
  });
};
