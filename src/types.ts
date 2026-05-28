// TODO: Rename this file to types.ts

// ==========================================================================
// 1. TODO: Define interface User & Project + Type Aliases
// ==========================================================================

// Define a Status type alias: "planning" | "in-progress" | "completed" | "archived"
export type ProjectStatus = "planning" | "in-progress" | "completed" | "archived";

// สามารถทำ Type Alias เพื่อคุมสิทธิ์การเข้าถึงเพิ่มเติมให้ปลอดภัยขึ้นได้ครับ
export type UserRole = "developer" | "admin" | "user" | "guest";

// TODO: Define interface User { id, name, email, role, skills, joinedAt }
export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;       // ใช้ประเภทข้อมูลที่บีบวงด้วย Literal Type
  skills: string[];    // Array ของข้อความ
  joinedAt: Date;      // Instance ของวัตถุวันที่
}

// TODO: Define interface Project { id, title, description, owner, status, tags, createdAt }
export interface Project {
  id: number;
  title: string;
  description: string;
  owner: User;          // ลิงก์ความสัมพันธ์เชื่อมโยงกับ Interface User ด้านบน
  status: ProjectStatus; // ใช้คู่กับ Status Type Alias ด้านบนตามใบสั่ง
  tags: string[];
  createdAt: Date;
}

// ==========================================================================
// 2. TODO: Add type annotations to all variables
// ==========================================================================

const userName: string = "Alice";
const userAge: number = 25;
const isActive: boolean = true;

// กำกับไทป์วัตถุ user โดยอ้างอิงพิมพ์เขียวจาก Interface User
const user: User = {
  id: 1,
  name: "Alice Johnson",
  email: "alice@example.com",
  role: "developer",
  skills: ["TypeScript", "React", "Node.js"],
  joinedAt: new Date("2026-01-15"),
};

// กำกับไทป์วัตถุ project โดยอ้างอิงพิมพ์เขียวจาก Interface Project
const project: Project = {
  id: 1,
  title: "Portfolio Website",
  description: "A personal portfolio built with HTML, CSS, and JavaScript",
  owner: user,
  status: "in-progress",
  tags: ["frontend", "portfolio"],
  createdAt: new Date("2026-03-01"),
};

export { userName, userAge, isActive, user, project };