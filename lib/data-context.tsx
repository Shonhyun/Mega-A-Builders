"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import type { Employee, Project, Tool, Material, ProgressReport, Engineer } from "./types"
import {
  MOCK_EMPLOYEES,
  MOCK_PROJECTS,
  MOCK_TOOLS,
  MOCK_MATERIALS,
  MOCK_PROGRESS_REPORTS,
  MOCK_ENGINEERS,
} from "./mock-data"

interface DataContextType {
  employees: Employee[]
  engineers: Engineer[]
  projects: Project[]
  tools: Tool[]
  materials: Material[]
  progressReports: ProgressReport[]

  addEmployee: (emp: Employee) => void
  updateEmployee: (id: string, emp: Partial<Employee>) => void
  deleteEmployee: (id: string) => void

  addEngineer: (eng: Engineer) => void
  updateEngineer: (id: string, eng: Partial<Engineer>) => void
  deleteEngineer: (id: string) => void

  addProject: (proj: Project) => void
  updateProject: (id: string, proj: Partial<Project>) => void
  deleteProject: (id: string) => void

  addTool: (tool: Tool) => void
  updateTool: (id: string, tool: Partial<Tool>) => void
  deleteTool: (id: string) => void

  addMaterial: (material: Material) => void
  updateMaterial: (id: string, material: Partial<Material>) => void
  deleteMaterial: (id: string) => void

  addProgressReport: (report: ProgressReport) => void
  updateProgressReport: (id: string, report: Partial<ProgressReport>) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [employees, setEmployees] = useState<Employee[]>(MOCK_EMPLOYEES)
  const [engineers, setEngineers] = useState<Engineer[]>(MOCK_ENGINEERS)
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS)
  const [tools, setTools] = useState<Tool[]>(MOCK_TOOLS)
  const [materials, setMaterials] = useState<Material[]>(MOCK_MATERIALS)
  const [progressReports, setProgressReports] = useState<ProgressReport[]>(MOCK_PROGRESS_REPORTS)

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("construction_data")
    if (saved) {
      const data = JSON.parse(saved)
      setEmployees(data.employees || MOCK_EMPLOYEES)
      setEngineers(data.engineers || MOCK_ENGINEERS)
      setProjects(data.projects || MOCK_PROJECTS)
      setTools(data.tools || MOCK_TOOLS)
      setMaterials(data.materials || MOCK_MATERIALS)
      setProgressReports(data.progressReports || MOCK_PROGRESS_REPORTS)
    }
  }, [])

  // Save to localStorage
  const saveData = (
    emps: Employee[],
    engs: Engineer[],
    projs: Project[],
    tls: Tool[],
    mats: Material[],
    reports: ProgressReport[],
  ) => {
    localStorage.setItem(
      "construction_data",
      JSON.stringify({
        employees: emps,
        engineers: engs,
        projects: projs,
        tools: tls,
        materials: mats,
        progressReports: reports,
      }),
    )
  }

  const addEmployee = (emp: Employee) => {
    const updated = [...employees, emp]
    setEmployees(updated)
    saveData(updated, engineers, projects, tools, materials, progressReports)
  }

  const updateEmployee = (id: string, updates: Partial<Employee>) => {
    const updated = employees.map((emp) => (emp.id === id ? { ...emp, ...updates } : emp))
    setEmployees(updated)
    saveData(updated, engineers, projects, tools, materials, progressReports)
  }

  const deleteEmployee = (id: string) => {
    const updated = employees.filter((emp) => emp.id !== id)
    setEmployees(updated)
    saveData(updated, engineers, projects, tools, materials, progressReports)
  }

  const addEngineer = (eng: Engineer) => {
    const updated = [...engineers, eng]
    setEngineers(updated)
    saveData(employees, updated, projects, tools, materials, progressReports)
  }

  const updateEngineer = (id: string, updates: Partial<Engineer>) => {
    const updated = engineers.map((eng) => (eng.id === id ? { ...eng, ...updates } : eng))
    setEngineers(updated)
    saveData(employees, updated, projects, tools, materials, progressReports)
  }

  const deleteEngineer = (id: string) => {
    const updated = engineers.filter((eng) => eng.id !== id)
    setEngineers(updated)
    saveData(employees, updated, projects, tools, materials, progressReports)
  }

  const addProject = (proj: Project) => {
    const updated = [...projects, proj]
    setProjects(updated)
    saveData(employees, engineers, updated, tools, materials, progressReports)
  }

  const updateProject = (id: string, updates: Partial<Project>) => {
    const updated = projects.map((proj) => (proj.id === id ? { ...proj, ...updates } : proj))
    setProjects(updated)
    saveData(employees, engineers, updated, tools, materials, progressReports)
  }

  const deleteProject = (id: string) => {
    const updated = projects.filter((proj) => proj.id !== id)
    setProjects(updated)
    saveData(employees, engineers, updated, tools, materials, progressReports)
  }

  const addTool = (tool: Tool) => {
    const updated = [...tools, tool]
    setTools(updated)
    saveData(employees, engineers, projects, updated, materials, progressReports)
  }

  const updateTool = (id: string, updates: Partial<Tool>) => {
    const updated = tools.map((tool) => (tool.id === id ? { ...tool, ...updates } : tool))
    setTools(updated)
    saveData(employees, engineers, projects, updated, materials, progressReports)
  }

  const deleteTool = (id: string) => {
    const updated = tools.filter((tool) => tool.id !== id)
    setTools(updated)
    saveData(employees, engineers, projects, updated, materials, progressReports)
  }

  const addMaterial = (material: Material) => {
    const updated = [...materials, material]
    setMaterials(updated)
    saveData(employees, engineers, projects, tools, updated, progressReports)
  }

  const updateMaterial = (id: string, updates: Partial<Material>) => {
    const updated = materials.map((material) => (material.id === id ? { ...material, ...updates } : material))
    setMaterials(updated)
    saveData(employees, engineers, projects, tools, updated, progressReports)
  }

  const deleteMaterial = (id: string) => {
    const updated = materials.filter((material) => material.id !== id)
    setMaterials(updated)
    saveData(employees, engineers, projects, tools, updated, progressReports)
  }

  const addProgressReport = (report: ProgressReport) => {
    const updated = [...progressReports, report]
    setProgressReports(updated)
    saveData(employees, engineers, projects, tools, materials, updated)
  }

  const updateProgressReport = (id: string, updates: Partial<ProgressReport>) => {
    const updated = progressReports.map((report) => (report.id === id ? { ...report, ...updates } : report))
    setProgressReports(updated)
    saveData(employees, engineers, projects, tools, materials, updated)
  }

  return (
    <DataContext.Provider
      value={{
        employees,
        engineers,
        projects,
        tools,
        materials,
        progressReports,
        addEmployee,
        updateEmployee,
        deleteEmployee,
        addEngineer,
        updateEngineer,
        deleteEngineer,
        addProject,
        updateProject,
        deleteProject,
        addTool,
        updateTool,
        deleteTool,
        addMaterial,
        updateMaterial,
        deleteMaterial,
        addProgressReport,
        updateProgressReport,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error("useData must be used within DataProvider")
  }
  return context
}
