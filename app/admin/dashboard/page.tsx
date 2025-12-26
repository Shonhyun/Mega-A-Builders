"use client"

import { ProtectedRoute } from "@/components/protected-route"
import { Sidebar } from "@/components/sidebar"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/lib/auth-context"
import { useData } from "@/lib/data-context"
import { Activity, Users, Briefcase, Package, TrendingUp, Wrench } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AdminDashboard() {
  const { user } = useAuth()
  const { employees, engineers, projects, tools, materials, progressReports } = useData()

  const ongoingProjects = projects.filter((p) => p.status === "ongoing").length
  const completedProjects = projects.filter((p) => p.status === "completed").length
  const activeEmployees = employees.filter((e) => e.status === "active").length
  const activeEngineers = engineers.filter((e) => e.status === "active").length

  const isSuperAdmin = user?.role === "super_admin"

  const stats = isSuperAdmin
    ? [
        {
          title: "Total Projects",
          value: projects.length,
          subtitle: `${ongoingProjects} ongoing, ${completedProjects} completed`,
          icon: Briefcase,
          color: "text-blue-500",
          bgColor: "bg-blue-500/10",
        },
        {
          title: "Total Employees",
          value: employees.length,
          subtitle: `${activeEmployees} active`,
          icon: Users,
          color: "text-green-500",
          bgColor: "bg-green-500/10",
        },
        {
          title: "Site Engineers",
          value: engineers.length,
          subtitle: `${activeEngineers} active`,
          icon: Wrench,
          color: "text-purple-500",
          bgColor: "bg-purple-500/10",
        },
        {
          title: "Inventory Items",
          value: tools.length + materials.length,
          subtitle: "Tools & materials",
          icon: Package,
          color: "text-orange-500",
          bgColor: "bg-orange-500/10",
        },
      ]
    : [
        {
          title: "Active Projects",
          value: ongoingProjects,
          subtitle: "Currently running",
          icon: Briefcase,
          color: "text-blue-500",
          bgColor: "bg-blue-500/10",
        },
        {
          title: "Team Members",
          value: activeEmployees,
          subtitle: "Assigned staff",
          icon: Users,
          color: "text-green-500",
          bgColor: "bg-green-500/10",
        },
        {
          title: "Total Inventory",
          value: tools.length + materials.length,
          subtitle: "Available items",
          icon: Package,
          color: "text-orange-500",
          bgColor: "bg-orange-500/10",
        },
        {
          title: "Progress Reports",
          value: progressReports.length,
          subtitle: "Site updates",
          icon: Activity,
          color: "text-purple-500",
          bgColor: "bg-purple-500/10",
        },
      ]

  const quickActions = isSuperAdmin
    ? [
        { href: "/admin/employees/new", label: "Add Employee" },
        { href: "/admin/engineers/new", label: "Create Engineer" },
        { href: "/admin/projects/new", label: "New Project" },
        { href: "/admin/tools-materials/tool/new", label: "Add Tool" },
        { href: "/admin/tools-materials/material/new", label: "Add Material" },
        { href: "/admin/reports", label: "View Reports" },
      ]
    : [
        { href: "/admin/employees/new", label: "Add Employee" },
        { href: "/admin/engineers/new", label: "Create Engineer" },
        { href: "/admin/projects/new", label: "New Project" },
        { href: "/admin/tools-materials/tool/new", label: "Add Tool" },
        { href: "/admin/reports", label: "View Reports" },
      ]

  return (
    <ProtectedRoute>
      <>
          <DashboardHeader
            title={`Welcome back, ${user?.name.split(" ")[0]} 👋`}
            description={isSuperAdmin ? "Mega A Builders - Complete System Overview" : "Project Management Dashboard"}
          />

          {/* Stats Grid with improved design */}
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
                        <p className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2 line-clamp-2 font-medium">
                          {stat.subtitle}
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

          {/* Quick Actions and Activity Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5 mb-6 sm:mb-8">
            <Card className="border-border bg-card/50 backdrop-blur-sm lg:col-span-2 hover-lift">
              <CardHeader className="p-4 sm:p-5 md:p-6">
                <CardTitle className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base md:text-lg font-bold">
                  <div className="p-2 rounded-lg bg-primary/10 flex-shrink-0">
                    <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  </div>
                  <span className="truncate">Quick Actions</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-5 md:p-6 pt-0">
                <div
                  className={`grid gap-2 sm:gap-3 ${isSuperAdmin ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4" : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4"}`}
                >
                  {quickActions.map((action, index) => (
                    <Link key={action.href} href={action.href}>
                      <Button
                        variant="outline"
                        style={{ animationDelay: `${index * 50}ms` }}
                        className="w-full bg-gradient-to-br from-background to-background/50 hover:from-primary/5 hover:to-primary/10 hover:border-primary/30 text-xs sm:text-sm h-auto py-2.5 sm:py-3 font-semibold transition-all duration-300 hover-lift animate-in fade-in slide-in-from-bottom-2"
                      >
                        {action.label}
                      </Button>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50 backdrop-blur-sm hover-lift">
              <CardHeader className="p-4 sm:p-5 md:p-6">
                <CardTitle className="flex items-center gap-2 text-sm sm:text-base md:text-lg font-bold">
                  <div className="p-2 rounded-lg bg-accent/10 flex-shrink-0">
                    <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                  </div>
                  <span className="truncate">Recent Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 sm:p-5 md:p-6 pt-0">
                <div className="space-y-3 sm:space-y-4">
                  {progressReports.slice(0, 3).map((report, index) => (
                    <div 
                      key={report.id} 
                      style={{ animationDelay: `${index * 100}ms` }}
                      className="pb-3 sm:pb-4 border-b border-border/50 last:border-0 last:pb-0 animate-in fade-in slide-in-from-left-2 duration-500"
                    >
                      <p className="text-xs sm:text-sm font-semibold text-foreground truncate">{report.title}</p>
                      <p className="text-xs text-muted-foreground mt-1 font-medium">{report.engineerName}</p>
                      <p className="text-xs text-muted-foreground/80">{report.reportDate}</p>
                    </div>
                  ))}
                  {progressReports.length === 0 && (
                    <p className="text-xs sm:text-sm text-muted-foreground text-center py-4">No recent activity</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Projects Section */}
          <Card className="border-border bg-card/50 backdrop-blur-sm hover-lift">
            <CardHeader className="p-4 sm:p-5 md:p-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <CardTitle className="flex items-center gap-2 sm:gap-3 text-sm sm:text-base md:text-lg font-bold">
                  <div className="p-2 rounded-lg bg-secondary/10 flex-shrink-0">
                    <Briefcase className="w-4 h-4 sm:w-5 sm:h-5 text-secondary" />
                  </div>
                  <span className="truncate">{isSuperAdmin ? "All Projects" : "Active Projects"}</span>
                </CardTitle>
                <Link href="/admin/projects">
                  <Button size="sm" variant="outline" className="bg-gradient-to-r from-primary/5 to-primary/10 hover:from-primary/10 hover:to-primary/15 border-primary/30 text-xs sm:text-sm w-full sm:w-auto font-semibold hover-lift">
                    View All →
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent className="p-4 sm:p-5 lg:p-6 pt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                {(isSuperAdmin ? projects : projects.filter((p) => p.status === "ongoing"))
                  .slice(0, 4)
                  .map((project, index) => (
                    <div 
                      key={project.id} 
                      style={{ animationDelay: `${index * 100}ms` }}
                      className="group p-4 sm:p-5 rounded-xl bg-gradient-to-br from-background to-background/50 border border-border hover:border-primary/30 transition-all duration-300 hover-lift animate-in fade-in slide-in-from-bottom-3"
                    >
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold text-foreground text-sm sm:text-base truncate group-hover:text-primary transition-colors">
                            {project.projectName}
                          </h3>
                          <p className="text-xs text-muted-foreground mt-1 truncate font-medium">{project.projectCode}</p>
                        </div>
                        <span
                          className={`text-xs px-2.5 py-1 rounded-full font-semibold flex-shrink-0 shadow-sm ${
                            project.status === "ongoing"
                              ? "bg-gradient-to-r from-green-500/10 to-green-500/20 text-green-600 dark:text-green-400 border border-green-500/20"
                              : project.status === "completed"
                                ? "bg-gradient-to-r from-blue-500/10 to-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-500/20"
                                : "bg-gradient-to-r from-yellow-500/10 to-yellow-500/20 text-yellow-600 dark:text-yellow-400 border border-yellow-500/20"
                          }`}
                        >
                          {project.status.replace("_", " ").toUpperCase()}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 line-clamp-1 font-medium">
                        📍 {project.location}
                      </p>
                      <div className="flex items-center justify-between text-xs gap-2 pt-3 border-t border-border/50">
                        <span className="text-muted-foreground truncate font-medium">
                          👥 {project.assignedEmployees.length} team members
                        </span>
                        <Link href={`/admin/projects/${project.id}`}>
                          <Button size="sm" variant="ghost" className="h-7 px-3 flex-shrink-0 text-xs font-semibold hover:bg-primary/10 hover:text-primary">
                            View →
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
              </div>
              {(isSuperAdmin ? projects : projects.filter((p) => p.status === "ongoing")).length === 0 && (
                <div className="text-center py-12">
                  <p className="text-sm text-muted-foreground">No projects found</p>
                </div>
              )}
            </CardContent>
          </Card>
      </>
    </ProtectedRoute>
  )
}
