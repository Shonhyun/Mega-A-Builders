"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { useData } from "@/lib/data-context"
import { Building2, Users, Package, TrendingUp, Briefcase, Wrench, BarChart3, PieChart as PieChartIcon } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts"

export default function SuperAdminReportsPage() {
  const { projects, employees, engineers, tools, materials } = useData()

  const projectStatusData = [
    { name: "Planning", value: projects.filter((p) => p.status === "planning").length, color: "#f59e0b" },
    { name: "Ongoing", value: projects.filter((p) => p.status === "ongoing").length, color: "#10b981" },
    { name: "Completed", value: projects.filter((p) => p.status === "completed").length, color: "#3b82f6" },
    { name: "On Hold", value: projects.filter((p) => p.status === "on_hold").length, color: "#ef4444" },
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

  const inventoryData = [
    { name: "Tools", value: tools.length, color: "#8b5cf6" },
    { name: "Materials", value: materials.length, color: "#f97316" },
  ]

  const COLORS = ["#f59e0b", "#10b981", "#3b82f6", "#ef4444", "#8b5cf6", "#f97316"]

  const stats = [
    {
      title: "Total Projects",
      value: projects.length,
      icon: Building2,
      color: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Total Workforce",
      value: employees.length + engineers.length,
      icon: Users,
      color: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Site Engineers",
      value: engineers.length,
      icon: Wrench,
      color: "text-purple-600 dark:text-purple-400",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Total Inventory",
      value: tools.length + materials.length,
      icon: Package,
      color: "text-orange-600 dark:text-orange-400",
      bgColor: "bg-orange-500/10",
    },
  ]

  // Calculate total budget
  const totalBudget = projects.reduce((sum, p) => sum + (parseFloat(p.budget) || 0), 0)
  const ongoingBudget = projects
    .filter((p) => p.status === "ongoing")
    .reduce((sum, p) => sum + (parseFloat(p.budget) || 0), 0)

  return (
    <>
      <DashboardHeader
        title="Reports & Analytics 📈"
        description="Comprehensive insights and system-wide analytics"
      />

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-6 sm:mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card 
              key={stat.title}
              style={{ animationDelay: `${index * 100}ms` }}
              className="border-border bg-card/50 backdrop-blur-sm hover-lift animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <CardContent className="p-5 sm:p-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-xs sm:text-sm text-muted-foreground font-semibold uppercase tracking-wide">
                    {stat.title}
                  </p>
                  <div className={`p-2 sm:p-2.5 rounded-xl ${stat.bgColor}`}>
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${stat.color}`} />
              </div>
            </div>
                <p className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                  {stat.value}
                </p>
          </CardContent>
        </Card>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 mb-6 sm:mb-8">
        {/* Project Status Chart */}
        <Card className="border-border bg-card/50 backdrop-blur-sm hover-lift">
          <CardHeader className="p-4 sm:p-5 lg:p-6">
            <CardTitle className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg font-bold">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <PieChartIcon className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 dark:text-blue-400" />
              </div>
              Project Status Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-5 lg:p-6 pt-0">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={projectStatusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {projectStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Employee Distribution */}
        <Card className="border-border bg-card/50 backdrop-blur-sm hover-lift">
          <CardHeader className="p-4 sm:p-5 lg:p-6">
            <CardTitle className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg font-bold">
              <div className="p-2 rounded-lg bg-green-500/10">
                <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 dark:text-green-400" />
              </div>
              Employee by Position
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 sm:p-5 lg:p-6 pt-0">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={employeeByPosition}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="value" fill="#10b981" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Budget Overview */}
      <Card className="border-border bg-gradient-to-br from-primary/5 via-card/50 to-secondary/5 backdrop-blur-sm hover-lift mb-6 sm:mb-8">
        <CardHeader className="p-4 sm:p-5 lg:p-6">
          <CardTitle className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg lg:text-xl font-bold">
            <div className="p-2 rounded-lg bg-primary/20">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
            </div>
            Budget Overview
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 lg:p-6 pt-0">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <div className="p-5 sm:p-6 rounded-2xl bg-card/80 border border-border">
              <p className="text-xs sm:text-sm text-muted-foreground font-semibold uppercase tracking-wide mb-2">
                Total Allocated
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-foreground">
                ₱{totalBudget.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground mt-2">Across all projects</p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-card/80 border border-border">
              <p className="text-xs sm:text-sm text-muted-foreground font-semibold uppercase tracking-wide mb-2">
                Active Projects
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-foreground">
                ₱{ongoingBudget.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground mt-2">Currently in progress</p>
            </div>
            <div className="p-5 sm:p-6 rounded-2xl bg-card/80 border border-border">
              <p className="text-xs sm:text-sm text-muted-foreground font-semibold uppercase tracking-wide mb-2">
                Average per Project
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-foreground">
                ₱{projects.length > 0 ? Math.round(totalBudget / projects.length).toLocaleString() : 0}
              </p>
              <p className="text-xs text-muted-foreground mt-2">Project average</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Overview */}
      <Card className="border-border bg-card/50 backdrop-blur-sm hover-lift">
        <CardHeader className="p-4 sm:p-5 lg:p-6">
          <CardTitle className="flex items-center gap-2 sm:gap-3 text-base sm:text-lg font-bold">
            <div className="p-2 rounded-lg bg-orange-500/10">
              <Package className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 dark:text-orange-400" />
            </div>
            Inventory Distribution
          </CardTitle>
        </CardHeader>
        <CardContent className="p-4 sm:p-5 lg:p-6 pt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={inventoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {inventoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col justify-center space-y-4">
              <div className="p-4 sm:p-5 rounded-xl bg-purple-500/10 border border-purple-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-purple-500/20">
                    <Package className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  </div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Tools</p>
                </div>
                <p className="text-3xl font-bold text-foreground">{tools.length}</p>
              </div>
              <div className="p-4 sm:p-5 rounded-xl bg-orange-500/10 border border-orange-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 rounded-lg bg-orange-500/20">
                    <Package className="w-5 h-5 text-orange-600 dark:text-orange-400" />
                  </div>
                  <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Materials</p>
                </div>
                <p className="text-3xl font-bold text-foreground">{materials.length}</p>
              </div>
            </div>
    </div>
        </CardContent>
      </Card>
    </>
  )
}
