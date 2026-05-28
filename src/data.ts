// TODO: Rename this file to data.ts
import { User } from "./types";

// ประยุกต์เพิ่มเติมสเปกโครงสร้างพนักงานให้ตรงกับข้อมูลในไฟล์นี้
// (เนื่องจากในไฟล์นี้ User มีฟิลด์ id, name, email, department)
export interface DataUser {
  id: number;
  name: string;
  email: string;
  department: string;
}

// TODO: Use readonly arrays where data should not be mutated
// ล็อกอาเรย์ข้อมูลตั้งต้นด้วย readonly ป้องกันการเผลอใช้คำสั่งประเภท .push() หรือ .pop()
const users: readonly DataUser[] = [
  { id: 1, name: "Alice", email: "alice@example.com", department: "Engineering" },
  { id: 2, name: "Bob", email: "bob@example.com", department: "Design" },
  { id: 3, name: "Carol", email: "carol@example.com", department: "Engineering" },
  { id: 4, name: "David", email: "david@example.com", department: "Product" },
];

// ==========================================================================
// TODO: Type the arrays, array method callbacks, and return values
// ==========================================================================

// คืนค่าออกไปเป็นอาเรย์ของชื่อพนักงาน (string[])
function getUserNames(users: readonly DataUser[]): string[] {
  return users.map((u: DataUser): string => u.name);
}

// คืนค่าออกไปเป็นอาเรย์ของกลุ่มวัตถุพนักงาน (DataUser[])
function getEngineers(users: readonly DataUser[]): DataUser[] {
  return users.filter((u: DataUser): boolean => u.department === "Engineering");
}

// การค้นหาชิ้นเดียวด้วย .find อาจจะเจอ (DataUser) หรือไม่เจอก็ได้ (undefined) ต้องใส่ Union Type เผื่อไว้
function findUser(users: readonly DataUser[], id: number): DataUser | undefined {
  return users.find((u: DataUser): boolean => u.id === id);
}

// จุดสำคัญ: กำหนดโครงสร้าง Object ผลลัพธ์สำหรับสะสมค่าสะพานไฟ { [key: string]: number }
interface DepartmentCount {
  [departmentName: string]: number;
}

function countByDepartment(users: readonly DataUser[]): DepartmentCount {
  // ใส่ Type กำกับไว้ที่ค่าเริ่มต้นของ ตัวสะสม (acc) ภายใน .reduce()
  return users.reduce((acc: DepartmentCount, user: DataUser): DepartmentCount => {
    acc[user.department] = (acc[user.department] || 0) + 1;
    return acc;
  }, {});
}

export { users, getUserNames, getEngineers, findUser, countByDepartment };