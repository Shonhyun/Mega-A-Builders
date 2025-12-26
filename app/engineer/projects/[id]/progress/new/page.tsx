"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { useRouter, useParams } from "next/navigation"
import { useState } from "react"
import type { ProgressReport } from "@/lib/types"
import { ChevronLeft } from "lucide-react"
import Link from "next/link"

export default function NewProgressReportPage() {
  const { user } = useAuth()
  const { addProgressReport, progressReports, employees } = useData()
  const router = useRouter()
  const params = useParams()
  const projectId = params.id as string
  const engineer = employees.find((e) => e.email === user?.email)

  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "on_track" as const,
    reportDate: new Date().toISOString().split("T")[0],
  })

  const handleChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value })
  }

  const handleSubmit = async () => {
    if (!formData.title || !formData.description) {
      alert("Please fill in required fields")
      return
    }

    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 400))

    const newId = String(Math.max(...progressReports.map((r) => Number.parseInt(r.id) || 0)) + 1)
    const newReport: ProgressReport = {
      id: newId,
      projectId,
      engineerId: engineer?.id || "",
      engineerName: user?.name || "",
      reportDate: formData.reportDate,
      title: formData.title,
      description: formData.description,
      status: formData.status,
      images: [],
      createdAt: new Date().toISOString(),
    }

    addProgressReport(newReport)
    setIsSaving(false)
    router.push(`/engineer/projects/${projectId}`)
  }

  return (
    <>
      <div className="flex items-center gap-2 mb-6">
        <Link href={`/engineer/projects/${projectId}`}>
          <Button variant="ghost" size="sm" className="px-2">
            <ChevronLeft className="w-4 h-4" />
          </Button>
        </Link>
        <DashboardHeader title="New Progress Report" description="Submit a project update" />
      </div>

      <Card className="border-border bg-card max-w-3xl">
        <CardHeader>
          <CardTitle>Report Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="text-sm font-medium block mb-2">
              Report Date <span className="text-red-500">*</span>
            </label>
            <Input
              type="date"
              value={formData.reportDate}
              onChange={(e) => handleChange("reportDate", e.target.value)}
              className="bg-background border-border"
            />
          </div>

          <div>
            <label className="text-sm font-medium block mb-2">
              Title <span className="text-red-500">*</span>
            </label>
            <Input
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              placeholder="e.g., Foundation Work Completed"
              className="bg-background border-border"
            />
          </div>

          <div>
            <label className="text-sm font-medium block mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Describe the work done, challenges, and next steps..."
              className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
              rows={6}
            />
          </div>

          <div>
            <label className="text-sm font-medium block mb-2">Status</label>
            <select
              value={formData.status}
              onChange={(e) => handleChange("status", e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-background border border-border text-foreground"
            >
              <option value="on_track">On Track</option>
              <option value="delayed">Delayed</option>
              <option value="issue">Issue</option>
              <option value="completed_phase">Completed Phase</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button onClick={handleSubmit} className="bg-primary hover:bg-primary/90" disabled={isSaving}>
              {isSaving ? "Submitting..." : "Submit Report"}
            </Button>
            <Link href={`/engineer/projects/${projectId}`}>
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
