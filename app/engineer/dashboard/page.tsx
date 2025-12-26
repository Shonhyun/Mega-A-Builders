"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { Button } from "@/components/ui/button"
import { Briefcase, FileText, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function EngineerDashboard() {
  const { user } = useAuth()
  const { projects, progressReports, employees } = useData()

  // Find engineer data
  const engineer = employees.find((e) => e.email === user?.email)
  const engineerId = engineer?.id

  // Get assigned projects
  const assignedProjects = projects.filter((p) => p.assignedEmployees.includes(engineerId || ""))

  // Get engineer's progress reports
  const myReports = progressReports.filter((r) => r.engineerId === engineerId)

  const stats = [
    {
      title: "Assigned Projects",
      value: assignedProjects.length,
      icon: Briefcase,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Progress Reports",
      value: myReports.length,
      icon: FileText,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
    {
      title: "Completed Phases",
      value: myReports.filter((r) => r.status === "completed_phase").length,
      icon: CheckCircle,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Pending Issues",
      value: myReports.filter((r) => r.status === "issue").length,
      icon: AlertCircle,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
    },
  ]

  return (
    <>
      <DashboardHeader
        title={`Welcome back, ${user?.name.split(" ")[0]} 👋`}
        description="Manage your assigned projects and submit progress reports"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 md:gap-5 mb-6 sm:mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card 
              key={stat.title} 
              style={{ animationDelay: `${index * 100}ms` }}
              className="border-border bg-card/50 backdrop-blur-sm hover-lift animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <CardContent className="p-4 sm:p-5 md:p-6">
                <div className="flex items-start justify-between gap-2 sm:gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm text-muted-foreground font-semibold uppercase tracking-wide truncate">
                      {stat.title}
                    </p>
                    <p className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mt-2 tracking-tight">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`p-2.5 sm:p-3 md:p-4 rounded-xl flex-shrink-0 ${stat.bgColor} shadow-sm`}>
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Projects Section */}
      <Card className="border-border bg-card/50 backdrop-blur-sm hover-lift mb-6 sm:mb-8">
        <CardHeader className="p-4 sm:p-5 lg:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <CardTitle className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg lg:text-xl font-bold">
              <div className="p-2 rounded-lg bg-primary/10">
                <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
              My Projects
            </CardTitle>
            <Link href="/engineer/projects">
              <Button size="sm" variant="outline" className="bg-gradient-to-r from-primary/5 to-primary/10 hover:from-primary/10 hover:to-primary/15 border-primary/30 text-xs sm:text-sm w-full sm:w-auto font-semibold hover-lift">
                View All →
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 lg:p-6 pt-0">
          {assignedProjects.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm text-muted-foreground">No projects assigned</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {assignedProjects.slice(0, 4).map((project, index) => (
                <div 
                  key={project.id} 
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="group p-4 sm:p-5 rounded-xl bg-gradient-to-br from-background to-background/50 border border-border hover:border-primary/30 transition-all duration-300 hover-lift animate-in fade-in slide-in-from-bottom-3"
                >
                  <h3 className="font-bold text-foreground text-sm sm:text-base mb-2 truncate group-hover:text-primary transition-colors">
                    {project.projectName}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 truncate font-medium">
                    📍 {project.location}
                  </p>
                  <div className="flex items-center justify-between pt-3 border-t border-border/50">
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-semibold shadow-sm ${
                        project.status === "ongoing" 
                          ? "bg-gradient-to-r from-green-500/10 to-green-500/20 text-green-600 dark:text-green-400 border border-green-500/20" 
                          : "bg-gradient-to-r from-blue-500/10 to-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                      }`}
                    >
                      {project.status.toUpperCase()}
                    </span>
                    <Link href={`/engineer/projects/${project.id}`}>
                      <Button size="sm" variant="ghost" className="h-7 px-3 text-xs font-semibold hover:bg-primary/10 hover:text-primary">
                        View →
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Recent Progress Reports */}
      <Card className="border-border bg-card/50 backdrop-blur-sm hover-lift">
        <CardHeader className="p-4 sm:p-5 lg:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <CardTitle className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg lg:text-xl font-bold">
              <div className="p-2 rounded-lg bg-orange-500/10">
                <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-orange-500" />
              </div>
              Recent Progress Reports
            </CardTitle>
            <Link href="/engineer/progress">
              <Button size="sm" variant="outline" className="bg-gradient-to-r from-primary/5 to-primary/10 hover:from-primary/10 hover:to-primary/15 border-primary/30 text-xs sm:text-sm w-full sm:w-auto font-semibold hover-lift">
                View All →
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 lg:p-6 pt-0">
          {myReports.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-sm text-muted-foreground">No progress reports yet</p>
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {myReports.slice(0, 5).map((report, index) => (
                <div
                  key={report.id}
                  style={{ animationDelay: `${index * 100}ms` }}
                  className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-background to-background/50 border border-border hover:border-primary/30 transition-all duration-300 hover-lift animate-in fade-in slide-in-from-left-2"
                >
                  <div className="flex flex-col sm:flex-row items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-foreground text-sm sm:text-base truncate">{report.title}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-1 font-medium">{report.reportDate}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground/80 mt-2 line-clamp-2">
                        {report.description.substring(0, 100)}...
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-semibold whitespace-nowrap flex-shrink-0 shadow-sm ${
                        report.status === "on_track"
                          ? "bg-gradient-to-r from-green-500/10 to-green-500/20 text-green-600 dark:text-green-400 border border-green-500/20"
                          : report.status === "delayed"
                            ? "bg-gradient-to-r from-yellow-500/10 to-yellow-500/20 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20"
                            : "bg-gradient-to-r from-red-500/10 to-red-500/20 text-red-600 dark:text-red-400 border border-red-500/20"
                      }`}
                    >
                      {report.status.replace("_", " ").toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </>
  )
}
