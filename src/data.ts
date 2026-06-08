import { User } from "./types";

export interface DataUser extends Partial<User> {
  id: number;
  name: string;
  email: string;
  department: string;
}

const users: readonly DataUser[] = [
  { id: 1, name: "Alice", email: "alice@example.com", department: "Engineering" },
  { id: 2, name: "Bob", email: "bob@example.com", department: "Design" },
  { id: 3, name: "Carol", email: "carol@example.com", department: "Engineering" },
  { id: 4, name: "David", email: "david@example.com", department: "Product" },
];

function getUserNames(users: readonly DataUser[]): string[] {
  return users.map((u: DataUser): string => u.name);
}

function getEngineers(users: readonly DataUser[]): DataUser[] {
  return users.filter((u: DataUser): boolean => u.department === "Engineering");
}

function findUser(users: readonly DataUser[], id: number): DataUser | undefined {
  return users.find((u: DataUser): boolean => u.id === id);
}

interface DepartmentCount {
  [key: string]: number;
}

function countByDepartment(users: readonly DataUser[]): DepartmentCount {
  const initialValue: DepartmentCount = {};
  return users.reduce<DepartmentCount>((acc, user) => {
    acc[user.department] = (acc[user.department] || 0) + 1;
    return acc;
  }, initialValue);
}

export { users, getUserNames, getEngineers, findUser, countByDepartment };