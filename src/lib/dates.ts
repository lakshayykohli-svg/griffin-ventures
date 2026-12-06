/**
 * Derive conference status dynamically from ISO date strings (`YYYY-MM-DD`).
 * Never hardcode "upcoming" vs "past" inside CMS data.
 */
export function getConferenceStatus(startDate: string, endDate?: string): "upcoming" | "past" {
  const reference = endDate || startDate;
  const target = new Date(`${reference}T23:59:59+05:30`);
  const now = new Date();
  return target.getTime() >= now.getTime() ? "upcoming" : "past";
}

/**
 * Generates upcoming month options from today's date forward for inquiry forms.
 */
export function getUpcomingMonthOptions(count = 8): string[] {
  const now = new Date();
  const options: string[] = [];
  const formatter = new Intl.DateTimeFormat("en-IN", {
    month: "long",
    year: "numeric",
  });

  for (let i = 1; i <= count; i += 1) {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    options.push(formatter.format(d));
  }
  options.push("Flexible / Exploratory discussion");
  return options;
}
