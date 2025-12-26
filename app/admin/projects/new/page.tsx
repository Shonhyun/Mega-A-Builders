"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useData } from "@/lib/data-context"
import { useRouter } from "next/navigation"
import { useState, useEffect } from "react"
import type { Project } from "@/lib/types"
import { ChevronLeft, Sparkles } from "lucide-react"
import Link from "next/link"

export default function NewProjectPage() {
  const { addProject, projects } = useData()
  const router = useRouter()
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState<Project>({
    id: "",
    projectName: "",
    projectCode: "",
    location: "",
    clientName: "",
    startDate: new Date().toISOString().split("T")[0],
    endDate: "",
    status: "planning",
    budget: 0,
    description: "",
    assignedEmployees: [],
    assignedEngineers: [],
    assignedTools: [],
    assignedMaterials: [],
  })

  // Auto-generate project code based on project name
  useEffect(() => {
    if (formData.projectName) {
      const year = new Date().getFullYear()
      const projectCount = projects.length + 1
      
      // Get initials from project name (first letter of each word)
      const initials = formData.projectName
        .split(' ')
        .map(word => word.charAt(0).toUpperCase())
        .join('')
        .slice(0, 3) // Max 3 letters
      
      const code = `${initials}-${year}-${String(projectCount).padStart(3, '0')}`
      setFormData(prev => ({ ...prev, projectCode: code }))
    } else {
      setFormData(prev => ({ ...prev, projectCode: "" }))
    }
  }, [formData.projectName, projects.length])

  const handleChange = (field: keyof Project, value: string | number) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSubmit = async () => {
    if (!formData.projectName || !formData.location || !formData.endDate) {
      alert("Please fill in required fields")
      return
    }

    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 400))

    const newId = `PROJ${String(projects.length + 1).padStart(3, "0")}`
    addProject({ ...formData, id: newId })
    setIsSaving(false)
    router.push("/admin/projects")
  }

  return (
    <>
      <div className="flex items-center gap-2 mb-6">
        <Link href="/admin/projects">
          <Button variant="ghost" size="sm" className="px-2">
            <ChevronLeft className="w-4 h-4" />
          </Button>
        </Link>
        <DashboardHeader title="Create Project" description="Add a new construction project" />
      </div>

      <Card className="border-border bg-card max-w-3xl">
        <CardHeader>
          <CardTitle>Project Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium block mb-2">
                Project Name <span className="text-red-500">*</span>
              </label>
              <Input
                value={formData.projectName}
                onChange={(e) => handleChange("projectName", e.target.value)}
                placeholder="e.g., Ayala Heights Residential"
                className="bg-background border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2 flex items-center gap-2">
                Project Code
                <span className="inline-flex items-center gap-1 text-xs text-primary font-semibold">
                  <Sparkles className="w-3 h-3" />
                  Auto-generated
                </span>
              </label>
              <Input
                value={formData.projectCode}
                readOnly
                placeholder="Will be generated from project name"
                className="bg-muted/50 border-border text-foreground font-mono cursor-not-allowed"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">
                Location <span className="text-red-500">*</span>
              </label>
              <Input
                value={formData.location}
                onChange={(e) => handleChange("location", e.target.value)}
                placeholder="e.g., Quezon City, Metro Manila"
                className="bg-background border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Client Name</label>
              <Input
                value={formData.clientName}
                onChange={(e) => handleChange("clientName", e.target.value)}
                placeholder="e.g., ABC Development Corp."
                className="bg-background border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Start Date</label>
              <Input
                type="date"
                value={formData.startDate}
                onChange={(e) => handleChange("startDate", e.target.value)}
                className="bg-background border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">
                End Date <span className="text-red-500">*</span>
              </label>
              <Input
                type="date"
                value={formData.endDate}
                onChange={(e) => handleChange("endDate", e.target.value)}
                className="bg-background border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Budget (PHP)</label>
              <Input
                type="number"
                value={formData.budget || ""}
                onChange={(e) => handleChange("budget", Number(e.target.value))}
                placeholder="e.g., 15000000"
                className="bg-background border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Status</label>
              <select
                value={formData.status}
                onChange={(e) => handleChange("status", e.target.value as any)}
                className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
              >
                <option value="planning">Planning</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
                <option value="on_hold">On Hold</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium block mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Add project details..."
              className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
              rows={4}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90" disabled={isSaving}>
              {isSaving ? "Creating..." : "Create Project"}
            </Button>
            <Link href="/admin/projects">
              <Button variant="outline" className="bg-transparent">
                Cancel
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
