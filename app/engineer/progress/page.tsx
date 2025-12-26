"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent } from "@/components/ui/card"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"

export default function EngineerProgressPage() {
  const { user } = useAuth()
  const { progressReports, employees, projects } = useData()

  const engineer = employees.find((e) => e.email === user?.email)
  const myReports = progressReports.filter((r) => r.engineerId === engineer?.id)

  return (
    <>
      <DashboardHeader title="My Progress Reports" description="All your project updates" />

      {myReports.length === 0 ? (
        <Card className="border-border bg-card">
          <CardContent className="p-12 text-center">
            <p className="text-muted-foreground">No progress reports submitted yet</p>
          </CardContent>
        </Card>
      ) : (
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <div className="space-y-4">
              {myReports
                .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
                .map((report) => {
                  const project = projects.find((p) => p.id === report.projectId)
                  return (
                    <div key={report.id} className="p-4 rounded-lg bg-background border border-border">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-semibold text-foreground">{report.title}</h3>
                          <p className="text-xs text-muted-foreground mt-1">
                            {project?.projectName} • {report.reportDate}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-medium px-2 py-1 rounded-full whitespace-nowrap ${
                            report.status === "on_track"
                              ? "bg-green-500/10 text-green-500"
                              : report.status === "delayed"
                                ? "bg-yellow-500/10 text-yellow-500"
                                : report.status === "issue"
                                  ? "bg-red-500/10 text-red-500"
                                  : "bg-blue-500/10 text-blue-500"
                          }`}
                        >
                          {report.status.replace("_", " ").toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground">{report.description}</p>
                    </div>
                  )
                })}
            </div>
          </CardContent>
        </Card>
      )}
    </>
  )
}
