export type UserRole = "super_admin" | "admin" | "engineer"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
}

export interface Engineer {
  id: string
  fullName: string
  email: string
  password?: string
  phone: string
  specialization: string
  dateHired: string
  dailyRate?: number
  status: "active" | "inactive"
  profilePhoto?: string | null
  assignedProjects: string[]
}

export interface Employee {
  id: string
  fullName: string
  phone: string
  email?: string
  position: string
  dateHired: string
  dailyRate?: number
  status: "active" | "inactive"
  profilePhoto: string | null
  notes: string
}

export interface Project {
  id: string
  projectName: string
  projectCode: string
  location: string
  clientName: string
  startDate: string
  endDate: string
  status: "planning" | "ongoing" | "completed" | "on_hold"
  budget: number
  description: string
  assignedEmployees: Array<{
    employeeId: string
    position: string
    assignedDate: string
    notes: string
  }>
  assignedEngineers: Array<{
    engineerId: string
    assignedDate: string
    role: string
  }>
  assignedTools: Array<{
    toolId: string
    quantity: number
    assignedDate: string
  }>
  assignedMaterials: Array<{
    materialId: string
    quantity: number
    assignedDate: string
  }>
}

export interface Tool {
  id: string
  toolName: string
  type: string
  totalQuantity: number
  availableQuantity: number
  unit: string
  condition?: "good" | "fair" | "poor" | "excellent"
  status: "available" | "in_use" | "maintenance"
  purchaseDate?: string
  notes?: string
  assignedTo?: Array<{
    projectId: string
    quantity: number
  }>
}

export interface Material {
  id: string
  materialName: string
  type: string
  totalQuantity: number
  availableQuantity: number
  unit: string
  costPerUnit?: number
  supplier?: string
  status: "available" | "in_use" | "low_stock"
  notes?: string
  assignedTo?: Array<{
    projectId: string
    quantity: number
  }>
}

export interface ProgressReport {
  id: string
  projectId: string
  engineerId: string
  engineerName: string
  reportDate: string
  title: string
  description: string
  status: "on_track" | "delayed" | "issue" | "completed_phase"
  images: string[]
  createdAt: string
}
