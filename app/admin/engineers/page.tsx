"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useData } from "@/lib/data-context"
import { Trash2, Edit, Plus, Search, X, Eye, Wrench, Phone, Mail, Calendar, Briefcase, FileText, ShieldCheck } from "lucide-react"
import { useState } from "react"
import type { Engineer } from "@/lib/types"

export default function EngineersPage() {
  const { engineers, deleteEngineer, updateEngineer, addEngineer, projects } = useData()
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedEngineer, setSelectedEngineer] = useState<Engineer | null>(null)
  const [isViewMode, setIsViewMode] = useState(true)
  const [isAddMode, setIsAddMode] = useState(false)
  const [formData, setFormData] = useState<Engineer>({
    id: "",
    fullName: "",
    email: "",
    password: "",
    phone: "",
    specialization: "Civil Engineering",
    dateHired: new Date().toISOString().split("T")[0],
    dailyRate: 0,
    status: "active",
    assignedProjects: [],
  })

  const filtered = engineers.filter((eng) => {
    const matchSearch = eng.fullName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                       eng.email.toLowerCase().includes(searchTerm.toLowerCase())
    return matchSearch
  })

  const SPECIALIZATIONS = [
    "Civil Engineering",
    "Structural Engineering", 
    "Electrical Engineering",
    "Mechanical Engineering",
    "Construction Management",
    "Site Engineering"
  ]

  const handleView = (eng: Engineer) => {
    setSelectedEngineer(eng)
    setFormData(eng)
    setIsViewMode(true)
    setIsAddMode(false)
  }

  const handleEdit = () => {
    setIsViewMode(false)
  }

  const handleAddNew = () => {
    setFormData({
      id: "",
      fullName: "",
      email: "",
      password: "",
      phone: "",
      specialization: "Civil Engineering",
      dateHired: new Date().toISOString().split("T")[0],
      dailyRate: 0,
      status: "active",
      assignedProjects: [],
    })
    setIsAddMode(true)
    setIsViewMode(false)
  }

  const handleSave = () => {
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert("Please fill in required fields (Name, Email, Phone)")
      return
    }

    if (isAddMode && !formData.password) {
      alert("Password is required for new engineer accounts")
      return
    }

    if (isAddMode) {
      const newId = String(Math.max(...engineers.map((e) => Number.parseInt(e.id) || 0), 0) + 1)
      addEngineer({ ...formData, id: newId })
      setIsAddMode(false)
    } else if (selectedEngineer) {
      updateEngineer(formData.id, formData)
      setSelectedEngineer(formData)
      setIsViewMode(true)
    }
  }

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this engineer?")) {
      deleteEngineer(id)
      setSelectedEngineer(null)
      setIsAddMode(false)
    }
  }

  const handleChange = (field: keyof Engineer, value: string | string[] | number) => {
    setFormData({ ...formData, [field]: value })
  }

  const closeModal = () => {
    setSelectedEngineer(null)
    setIsAddMode(false)
    setIsViewMode(true)
  }

  const getAssignedProjectNames = (projectIds: string[]) => {
    return projectIds.map(id => {
      const project = projects.find(p => p.id === id)
      return project?.projectName || "Unknown Project"
    })
  }

  return (
    <>
      <DashboardHeader title="Engineers" description="Manage site engineers and technical staff" />

      {/* Search & Filter Card */}
      <Card className="border-border bg-card/50 backdrop-blur-sm hover-lift mb-4 sm:mb-6">
        <CardContent className="p-4 sm:p-5 lg:p-6">
          <div className="flex flex-col gap-4">
            <div className="w-full">
              <label className="text-xs sm:text-sm font-semibold block mb-2">Search Engineers</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                <Input
                  placeholder="Search by name or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background border-border text-sm h-11"
                />
              </div>
            </div>
            <div className="flex items-end">
              <Button 
                onClick={handleAddNew}
                className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold w-full h-11 text-sm shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 transition-all hover-lift"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Engineer Account
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Engineers Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
        {filtered.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <Wrench className="w-12 h-12 text-muted-foreground/50 mx-auto mb-3" />
            <p className="text-sm text-muted-foreground">No engineers found</p>
          </div>
        ) : (
          filtered.map((eng, index) => (
            <Card 
              key={eng.id}
              style={{ animationDelay: `${index * 50}ms` }}
              className="group border-border bg-card/50 backdrop-blur-sm hover-lift cursor-pointer animate-in fade-in slide-in-from-bottom-3 duration-500"
              onClick={() => handleView(eng)}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500/20 to-purple-500/10 flex items-center justify-center flex-shrink-0">
                      <Wrench className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-foreground text-sm truncate group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {eng.fullName}
                      </h3>
                      <p className="text-xs text-muted-foreground font-medium truncate">{eng.specialization}</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Mail className="w-3.5 h-3.5" />
                    <span className="truncate">{eng.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Phone className="w-3.5 h-3.5" />
                    <span className="truncate">{eng.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>{eng.assignedProjects.length} projects</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border/50">
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                      eng.status === "active" 
                        ? "bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20" 
                        : "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
                    }`}
                  >
                    {eng.status === "active" ? "Active" : "Inactive"}
                  </span>
                  <Eye className="w-4 h-4 text-muted-foreground group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors" />
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Modal */}
      {(selectedEngineer || isAddMode) && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
          <div 
            className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-4 duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-purple-500/10 via-card to-purple-500/10 backdrop-blur-xl border-b border-border p-5 sm:p-6 flex items-center justify-between z-10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-500/10">
                  <Wrench className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">
                    {isAddMode ? "Create Engineer Account" : isViewMode ? formData.fullName : "Edit Engineer"}
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {isAddMode ? "Create a new engineer account" : isViewMode ? "View engineer details" : "Update engineer information"}
                  </p>
                </div>
              </div>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-background rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-6 space-y-6">
              {isViewMode && !isAddMode ? (
                /* View Mode */
                <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Wrench className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Full Name</p>
                      </div>
                      <p className="text-sm font-bold text-foreground">{formData.fullName}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Specialization</p>
                      </div>
                      <p className="text-sm font-bold text-foreground">{formData.specialization}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Mail className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Email</p>
                      </div>
                      <p className="text-sm font-bold text-foreground break-all">{formData.email}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Phone className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Phone</p>
                      </div>
                      <p className="text-sm font-bold text-foreground">{formData.phone}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Date Hired</p>
                      </div>
                      <p className="text-sm font-bold text-foreground">{new Date(formData.dateHired).toLocaleDateString()}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Daily Rate</p>
                      </div>
                      <p className="text-sm font-bold text-foreground">₱{formData.dailyRate?.toLocaleString() || 0}</p>
                    </div>

                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Status</p>
                      </div>
                      <span
                        className={`inline-flex text-xs px-2.5 py-1 rounded-full font-semibold ${
                          formData.status === "active" 
                            ? "bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20" 
                            : "bg-red-500/10 text-red-600 dark:text-red-400 border border-red-500/20"
                        }`}
                      >
                        {formData.status === "active" ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>

                  {formData.assignedProjects.length > 0 && (
                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-3">
                        <Briefcase className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Assigned Projects</p>
                      </div>
                      <div className="space-y-2">
                        {getAssignedProjectNames(formData.assignedProjects).map((name, idx) => (
                          <div key={idx} className="text-sm text-foreground font-medium p-2 rounded-lg bg-background/50">
                            • {name}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Edit/Add Mode */
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold block mb-2">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <Input
                        value={formData.fullName}
                        onChange={(e) => handleChange("fullName", e.target.value)}
                        placeholder="Enter full name"
                        className="bg-background border-border h-11"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold block mb-2">Specialization</label>
                      <select
                        value={formData.specialization}
                        onChange={(e) => handleChange("specialization", e.target.value)}
                        className="w-full px-3 py-2.5 h-11 rounded-xl bg-background border border-border text-foreground font-medium"
                      >
                        {SPECIALIZATIONS.map((spec) => (
                          <option key={spec} value={spec}>
                            {spec}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-semibold block mb-2">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="engineer@example.com"
                        className="bg-background border-border h-11"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold block mb-2">
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <Input
                        value={formData.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        placeholder="Enter phone number"
                        className="bg-background border-border h-11"
                      />
                    </div>

                    {isAddMode && (
                      <div>
                        <label className="text-sm font-semibold block mb-2">
                          Password <span className="text-red-500">*</span>
                        </label>
                        <Input
                          type="password"
                          value={formData.password}
                          onChange={(e) => handleChange("password", e.target.value)}
                          placeholder="Enter password"
                          className="bg-background border-border h-11"
                        />
                      </div>
                    )}

                    <div>
                      <label className="text-sm font-semibold block mb-2">Date Hired</label>
                      <Input
                        type="date"
                        value={formData.dateHired}
                        onChange={(e) => handleChange("dateHired", e.target.value)}
                        className="bg-background border-border h-11"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold block mb-2">Daily Rate (₱)</label>
                      <Input
                        type="number"
                        value={formData.dailyRate || ""}
                        onChange={(e) => handleChange("dailyRate", e.target.value ? Number(e.target.value) : 0)}
                        placeholder="Enter daily rate"
                        className="bg-background border-border h-11"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold block mb-2">Status</label>
                      <div className="flex gap-4 mt-3">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            checked={formData.status === "active"}
                            onChange={() => handleChange("status", "active")}
                            className="w-4 h-4"
                          />
                          <span className="text-sm font-medium">Active</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            checked={formData.status === "inactive"}
                            onChange={() => handleChange("status", "inactive")}
                            className="w-4 h-4"
                          />
                          <span className="text-sm font-medium">Inactive</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-card/95 backdrop-blur-xl border-t border-border p-5 sm:p-6 flex flex-wrap gap-3">
              {isViewMode && !isAddMode ? (
                <>
                  <Button
                    onClick={handleEdit}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold h-11 shadow-lg shadow-purple-500/25"
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit Engineer
                  </Button>
                  <Button
                    onClick={() => handleDelete(formData.id)}
                    variant="outline"
                    className="bg-gradient-to-r from-destructive/10 to-destructive/5 hover:from-destructive/20 hover:to-destructive/15 border-destructive/30 text-destructive font-semibold h-11"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    onClick={handleSave}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-500 hover:to-purple-600 text-white font-semibold h-11 shadow-lg shadow-purple-500/25"
                  >
                    {isAddMode ? "Create Engineer" : "Save Changes"}
                  </Button>
                  <Button
                    onClick={isAddMode ? closeModal : () => setIsViewMode(true)}
                    variant="outline"
                    className="bg-transparent border-border font-semibold h-11"
                  >
                    Cancel
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
