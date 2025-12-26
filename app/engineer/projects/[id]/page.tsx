"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useData } from "@/lib/data-context"
import { useParams } from "next/navigation"
import { ChevronLeft, Plus } from "lucide-react"
import Link from "next/link"

export default function EngineerProjectDetailPage() {
  const { projects, employees, progressReports } = useData()
  const params = useParams()
  const id = params.id as string

  const project = projects.find((p) => p.id === id)
  const assignedTeam = employees.filter((e) => project?.assignedEmployees.includes(e.id))
  const projectReports = progressReports.filter((r) => r.projectId === id)

  if (!project) {
    return <div className="text-center py-8">Project not found</div>
  }

  return (
    <>
      <div className="flex items-center gap-2 mb-6">
        <Link href="/engineer/projects">
          <Button variant="ghost" size="sm" className="px-2">
            <ChevronLeft className="w-4 h-4" />
          </Button>
        </Link>
        <DashboardHeader title={project.projectName} description={project.location} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Project Info */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Project Information</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Client</p>
                <p className="font-medium text-foreground">{project.clientName}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Budget</p>
                <p className="font-medium text-foreground">₱{(project.budget / 1000000).toFixed(2)}M</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-muted-foreground mb-1">Duration</p>
                <p className="font-medium text-foreground">
                  {new Date(project.startDate).toLocaleDateString()} - {new Date(project.endDate).toLocaleDateString()}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-xs text-muted-foreground mb-1">Description</p>
                <p className="text-foreground text-sm">{project.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Team Members */}
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
            </CardHeader>
            <CardContent>
              {assignedTeam.length === 0 ? (
                <p className="text-muted-foreground text-sm">No team members assigned</p>
              ) : (
                <div className="space-y-3">
                  {assignedTeam.map((emp) => (
                    <div key={emp.id} className="p-3 rounded-lg bg-background border border-border">
                      <p className="font-medium text-foreground">{emp.fullName}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{emp.position}</p>
                      {emp.phone && <p className="text-xs text-muted-foreground mt-0.5">{emp.phone}</p>}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Progress Reports */}
          <Card className="border-border bg-card">
            <CardHeader className="flex items-center justify-between flex-row">
              <CardTitle>Progress Reports</CardTitle>
              <Link href={`/engineer/projects/${id}/progress/new`}>
                <Button size="sm" className="bg-primary hover:bg-primary/90">
                  <Plus className="w-4 h-4 mr-1" />
                  Add Report
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {projectReports.length === 0 ? (
                <p className="text-muted-foreground text-sm">No progress reports yet</p>
              ) : (
                <div className="space-y-4">
                  {projectReports.map((report) => (
                    <div key={report.id} className="p-4 rounded-lg bg-background border border-border">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-foreground">{report.title}</h4>
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded-full ${
                            report.status === "on_track"
                              ? "bg-green-500/10 text-green-500"
                              : report.status === "delayed"
                                ? "bg-yellow-500/10 text-yellow-500"
                                : "bg-red-500/10 text-red-500"
                          }`}
                        >
                          {report.status.replace("_", " ").toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{report.description}</p>
                      <p className="text-xs text-muted-foreground">{report.reportDate}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <Card className="border-border bg-card h-fit">
          <CardHeader>
            <CardTitle className="text-lg">Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Status</p>
              <span
                className={`text-sm font-medium px-2 py-1 rounded-full ${
                  project.status === "ongoing" ? "bg-green-500/10 text-green-500" : "bg-blue-500/10 text-blue-500"
                }`}
              >
                {project.status.toUpperCase()}
              </span>
            </div>
            <div className="border-t border-border pt-4">
              <p className="text-xs text-muted-foreground mb-1">Team Size</p>
              <p className="text-2xl font-bold text-foreground">{assignedTeam.length}</p>
            </div>
            <div className="border-t border-border pt-4">
              <p className="text-xs text-muted-foreground mb-1">Reports Submitted</p>
              <p className="text-2xl font-bold text-foreground">{projectReports.length}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
