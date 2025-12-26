"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useData } from "@/lib/data-context"
import { useRouter } from "next/navigation"
import { useState } from "react"
import type { Engineer } from "@/lib/types"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function NewEngineerPage() {
  const { addEngineer, engineers } = useData()
  const router = useRouter()
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState<Engineer>({
    id: "",
    fullName: "",
    email: "",
    phone: "",
    status: "active",
    assignedProjects: [],
    createdAt: new Date().toISOString().split("T")[0],
  })

  const handleChange = (field: keyof Engineer, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSubmit = async () => {
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert("Please fill in all required fields")
      return
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      alert("Please enter a valid email address")
      return
    }

    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 400))

    const newId = String(Math.max(...engineers.map((e) => Number.parseInt(e.id) || 0), 0) + 1)
    addEngineer({ ...formData, id: newId })
    setIsSaving(false)
    router.push("/admin/engineers")
  }

  return (
    <>
      <div className="flex items-center gap-2 mb-6">
        <Link href="/admin/engineers">
          <Button variant="ghost" size="sm" className="px-2">
            <ChevronLeft className="w-4 h-4" />
          </Button>
        </Link>
        <DashboardHeader title="Create Engineer Account" description="Register a new site engineer" />
      </div>

      <Card className="border-border bg-card max-w-2xl">
        <CardHeader>
          <CardTitle>Engineer Information</CardTitle>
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
              <label className="text-sm font-medium block mb-2">
                Email <span className="text-red-500">*</span>
              </label>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="engineer@example.com"
                className="bg-background border-border"
              />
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

          <div className="flex gap-3 pt-4">
            <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90" disabled={isSaving}>
              {isSaving ? "Creating..." : "Create Engineer Account"}
            </Button>
            <Link href="/admin/engineers">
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
