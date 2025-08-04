const thaiMonthNames = [
  "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
  "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
];

export function FormatImageUrl(url?: string): string {
  if (!url) return '/default-event-cover.jpg';
  if (url.startsWith('/')) return url;
  return '/' + url;
}

export function FormatThaiDateRange(sessions: { start_time: string }[]): string {
    if (!sessions || sessions.length === 0) return "ไม่พบวันแสดง";

    const dates = sessions
        .map(s => new Date(s.start_time))
        .sort((a, b) => a.getTime() - b.getTime());

    const start = dates[0];
    const end = dates[dates.length - 1];

    const startDay = start.getDate();
    const endDay = end.getDate();
    const month = thaiMonthNames[start.getMonth()];
    const year = start.getFullYear() + 543;

    if (startDay === endDay) {
        return `${startDay} ${month} ${year}`;
    } else {
        return `${startDay}-${endDay} ${month} ${year}`;
    }
}

export function FormatThaiDateWithDay(dateStr: string): string {
    const date = new Date(dateStr);
    const options: Intl.DateTimeFormatOptions = {
        day: "2-digit",
        month: "long",
        year: "numeric",
        weekday: "long",
    };
    return new Intl.DateTimeFormat("th-TH", options).format(date);
}

export function getFullName(first?: string | null, last?: string | null): string {
  const f = first?.trim() || "";
  const l = last?.trim() || "";
  return f || l ? `${f} ${l}`.trim() : "-";
}