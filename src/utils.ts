// TODO: Rename this file to utils.ts

// ==========================================================================
// 1. TODO: Add parameter types and return types to all functions
// ==========================================================================

function formatName(first: string, last: string): string {
  return `${first} ${last}`;
}

function calculateAge(birthYear: number): number {
  return new Date().getFullYear() - birthYear;
}

// ใช้ Literal Types คุมความปลอดภัยไม่ให้พิมพ์ช่วงเวลาแปลกๆ นอกเหนือจากสเปกเข้ามา
function getGreeting(name: string, timeOfDay: "morning" | "afternoon" | "evening"): string {
  if (timeOfDay === "morning") return `Good morning, ${name}!`;
  if (timeOfDay === "afternoon") return `Good afternoon, ${name}!`;
  return `Good evening, ${name}!`;
}

// ==========================================================================
// 2. TODO: Add type narrowing to this function
// ==========================================================================
// Use union types where appropriate: รับได้ทั้ง string, number หรือ boolean
function formatValue(value: string | number | boolean): string {
  // ทำ Type Narrowing หน้างานด้วย typeof ในบล็อกเงื่อนไขตามเกณฑ์
  if (typeof value === "string") {
    return value.toUpperCase();
  }
  if (typeof value === "number") {
    return value.toFixed(2);
  }
  return String(value);
}

// ==========================================================================
// 3. ✨ โบนัสพาร์ท Generics สำหรับฟังก์ชัน findById
// ==========================================================================
// <T extends { id: string | number }> คือการการันตีว่า วัตถุในอาเรย์นั้นๆ ต้องมีฟิลด์ id แน่นอน
function findById<T extends { id: string | number }>(
  items: T[], 
  id: string | number
): T | null {
  return items.find((item: T): boolean => item.id === id) || null;
}

export { formatName, calculateAge, getGreeting, formatValue, findById };