"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useData } from "@/lib/data-context"
import { useState } from "react"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

export default function AdminReportsPage() {
  const { projects, employees, engineers, tools, materials, progressReports } = useData()
  const [activeTab, setActiveTab] = useState<"overview" | "projects" | "team" | "resources">("overview")

  const ongoingProjects = projects.filter((p) => p.status === "ongoing").length
  const completedProjects = projects.filter((p) => p.status === "completed").length
  const activeEmployees = employees.filter((e) => e.status === "active").length
  const activeEngineers = engineers.filter((e) => e.status === "active").length

  const projectStatusData = [
    { name: "Planning", value: projects.filter((p) => p.status === "planning").length },
    { name: "Ongoing", value: ongoingProjects },
    { name: "Completed", value: completedProjects },
    { name: "On Hold", value: projects.filter((p) => p.status === "on_hold").length },
  ].filter((item) => item.value > 0)

  const employeeByPosition = Object.entries(
    employees.reduce(
      (acc, emp) => {
        acc[emp.position] = (acc[emp.position] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    ),
  ).map(([position, count]) => ({ name: position, value: count }))

  const resourceData = [
    { name: "Tools", value: tools.length },
    { name: "Materials", value: materials.length },
  ]

  const COLORS = ["#2563eb", "#f97316", "#10b981", "#ef4444"]

  const handleDownload = (format: "pdf" | "excel") => {
    alert(`Downloading ${format.toUpperCase()} report...`)
  }

  return (
    <>
      <DashboardHeader title="Reports & Analytics" description="In-depth system analytics" />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Active Projects</p>
            <p className="text-3xl font-bold text-foreground mb-1">{ongoingProjects}</p>
            <p className="text-xs text-muted-foreground">{completedProjects} completed</p>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Team Members</p>
            <p className="text-3xl font-bold text-foreground mb-1">{activeEmployees}</p>
            <p className="text-xs text-muted-foreground">{activeEngineers} engineers</p>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Inventory Items</p>
            <p className="text-3xl font-bold text-foreground mb-1">{tools.length + materials.length}</p>
            <p className="text-xs text-muted-foreground">
              {tools.length} tools • {materials.length} materials
            </p>
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground mb-2">Progress Reports</p>
            <p className="text-3xl font-bold text-foreground mb-1">{progressReports.length}</p>
            <p className="text-xs text-muted-foreground">Site updates</p>
          </CardContent>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {["overview", "projects", "team", "resources"].map((tab) => (
          <Button
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            variant={activeTab === tab ? "default" : "outline"}
            className={`text-xs whitespace-nowrap ${activeTab === tab ? "bg-primary" : "bg-transparent"}`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </Button>
        ))}
      </div>

      {/* Content Sections */}
      {activeTab === "overview" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Project Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={projectStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {projectStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Budget Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Allocated</p>
                <p className="text-2xl font-bold text-foreground">
                  ₱{(projects.reduce((sum, p) => sum + p.budget, 0) / 1000000).toFixed(2)}M
                </p>
              </div>
              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground mb-1">Average per Project</p>
                <p className="text-2xl font-bold text-primary">
                  ₱{(projects.reduce((sum, p) => sum + p.budget, 0) / projects.length / 1000000).toFixed(2)}M
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "projects" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Status Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={projectStatusData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="name" stroke="#9ca3af" style={{ fontSize: "12px" }} />
                  <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} />
                  <Tooltip />
                  <Bar dataKey="value" fill="#2563eb" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Project Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Projects</p>
                <p className="text-2xl font-bold text-foreground">{projects.length}</p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-1">Completion Rate</p>
                <p className="text-2xl font-bold text-green-500">
                  {((completedProjects / projects.length) * 100).toFixed(1)}%
                </p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-1">In Progress</p>
                <p className="text-2xl font-bold text-blue-500">{ongoingProjects}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "team" && (
        <Card className="border-border bg-card mb-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Team Distribution by Position</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={employeeByPosition}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="name" stroke="#9ca3af" style={{ fontSize: "12px" }} />
                <YAxis stroke="#9ca3af" style={{ fontSize: "12px" }} />
                <Tooltip />
                <Bar dataKey="value" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      {activeTab === "resources" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Resource Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={resourceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {resourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % 2]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Resource Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Total Tools</p>
                <p className="text-2xl font-bold text-foreground">{tools.length}</p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-1">Total Materials</p>
                <p className="text-2xl font-bold text-foreground">{materials.length}</p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-1">Total Inventory</p>
                <p className="text-2xl font-bold text-orange-500">{tools.length + materials.length}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Export Section */}
      <Card className="border-border bg-card">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Export Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Button onClick={() => handleDownload("pdf")} variant="outline" className="bg-transparent text-sm">
              Download PDF
            </Button>
            <Button onClick={() => handleDownload("excel")} variant="outline" className="bg-transparent text-sm">
              Download Excel
            </Button>
            <Button onClick={() => window.print()} variant="outline" className="bg-transparent text-sm">
              Print Report
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  )
}
