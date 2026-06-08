function formatName(first: string, last: string): string {
  return `${first} ${last}`;
}

function calculateAge(birthYear: number): number {
  return new Date().getFullYear() - birthYear;
}

function getGreeting(name: string, timeOfDay: "morning" | "afternoon" | "evening"): string {
  if (timeOfDay === "morning") return `Good morning, ${name}!`;
  if (timeOfDay === "afternoon") return `Good afternoon, ${name}!`;
  return `Good evening, ${name}!`;
}

function formatValue(value: string | number | boolean): string {
  if (typeof value === "string") return value.toUpperCase();
  if (typeof value === "number") return value.toFixed(2);
  return String(value);
}

function findById<T extends { id: string | number }>(
  items: T[], 
  id: string | number
): T | null {
  return items.find((item: T): boolean => item.id === id) || null;
}

export { formatName, calculateAge, getGreeting, formatValue, findById };