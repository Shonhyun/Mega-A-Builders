"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useData } from "@/lib/data-context"
import { useRouter } from "next/navigation"
import { useState } from "react"
import type { Employee } from "@/lib/types"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function NewEmployeePage() {
  const { addEmployee, employees } = useData()
  const router = useRouter()
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState<Employee>({
    id: "",
    fullName: "",
    phone: "",
    position: "Labor",
    dateHired: new Date().toISOString().split("T")[0],
    status: "active",
    profilePhoto: null,
    notes: "",
  })

  const handleChange = (field: keyof Employee, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSubmit = async () => {
    if (!formData.fullName || !formData.phone) {
      alert("Please fill in required fields")
      return
    }

    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 400))

    const newId = String(Math.max(...employees.map((e) => Number.parseInt(e.id) || 0)) + 1)
    addEmployee({ ...formData, id: newId })
    setIsSaving(false)
    router.push("/admin/employees")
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
        <DashboardHeader title="Add Employee" description="Create a new employee record" />
      </div>

      <Card className="border-border bg-card max-w-2xl">
        <CardHeader>
          <CardTitle>Employee Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium block mb-2">
                Full Name <span className="text-red-500">*</span>
              </label>
              <Input
                value={formData.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                placeholder="Enter full name"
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
              <label className="text-sm font-medium block mb-2">
                Phone <span className="text-red-500">*</span>
              </label>
              <Input
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="Enter phone number"
                className="bg-background border-border"
              />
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
              <div className="flex gap-4 mt-2">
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
          </div>

          <div>
            <label className="text-sm font-medium block mb-2">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => handleChange("notes", e.target.value)}
              placeholder="Add any additional notes..."
              className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
              rows={3}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90" disabled={isSaving}>
              {isSaving ? "Creating..." : "Create Employee"}
            </Button>
            <Link href="/admin/employees">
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
