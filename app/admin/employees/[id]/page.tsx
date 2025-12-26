"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useData } from "@/lib/data-context"
import { useRouter, useParams } from "next/navigation"
import { useState, useEffect } from "react"
import type { Employee } from "@/lib/types"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function EmployeeDetailPage() {
  const { employees, updateEmployee } = useData()
  const router = useRouter()
  const params = useParams()
  const id = params.id as string

  const employee = employees.find((e) => e.id === id)
  const [formData, setFormData] = useState<Employee | null>(null)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (employee) {
      setFormData(employee)
    }
  }, [employee])

  const handleChange = (field: keyof Employee, value: string) => {
    if (!formData) return
    setFormData({ ...formData, [field]: value })
  }

  const handleSave = async () => {
    if (!formData) return
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 400))
    updateEmployee(formData.id, formData)
    setIsSaving(false)
    router.push("/admin/employees")
  }

  if (!formData) {
    return <div className="text-center py-8">Employee not found</div>
  }

  const POSITIONS = ["Engineer", "Foreman", "Carpenter", "Electrician", "Labor", "Mason", "Welder", "Driver"]

  return (
    <>
      <div className="flex items-center gap-2 mb-6">
        <Link href="/admin/employees">
          <Button variant="ghost" size="sm" className="px-2">
            <ChevronLeft className="w-4 h-4" />
          </Button>
        </Link>
        <DashboardHeader title={formData.fullName} description="Edit employee details" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-border bg-card">
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium block mb-2">Full Name</label>
              <Input
                value={formData.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                className="bg-background border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Email</label>
              <Input
                type="email"
                value={formData.email || ""}
                onChange={(e) => handleChange("email", e.target.value)}
                className="bg-background border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Phone</label>
              <Input
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className="bg-background border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Position</label>
              <select
                value={formData.position}
                onChange={(e) => handleChange("position", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
              >
                {POSITIONS.map((pos) => (
                  <option key={pos} value={pos}>
                    {pos}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Date Hired</label>
              <Input
                type="date"
                value={formData.dateHired}
                onChange={(e) => handleChange("dateHired", e.target.value)}
                className="bg-background border-border"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Status</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={formData.status === "active"}
                    onChange={() => handleChange("status", "active")}
                  />
                  <span className="text-sm">Active</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    checked={formData.status === "inactive"}
                    onChange={() => handleChange("status", "inactive")}
                  />
                  <span className="text-sm">Inactive</span>
                </label>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium block mb-2">Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => handleChange("notes", e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
                rows={3}
              />
            </div>
            <div className="flex gap-3 pt-4">
              <Button onClick={handleSave} className="bg-primary hover:bg-primary/90" disabled={isSaving}>
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
              <Link href="/admin/employees">
                <Button variant="outline" className="bg-transparent">
                  Cancel
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardHeader>
            <CardTitle>Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Employee ID</p>
              <p className="font-mono text-sm text-foreground">{formData.id}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Date Hired</p>
              <p className="text-sm text-foreground">{new Date(formData.dateHired).toLocaleDateString()}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Current Status</p>
              <span
                className={`text-xs font-medium px-2 py-1 rounded-full ${
                  formData.status === "active" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                }`}
              >
                {formData.status.charAt(0).toUpperCase() + formData.status.slice(1)}
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
