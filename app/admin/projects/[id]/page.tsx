"use client"

import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useData } from "@/lib/data-context"
import { useRouter, useParams } from "next/navigation"
import { useState } from "react"
import { ChevronLeft, Trash2, Plus, X } from "lucide-react"
import Link from "next/link"

export default function ProjectDetailPage() {
  const { projects, employees, engineers, tools, materials, updateProject, deleteProject } = useData()
  const router = useRouter()
  const params = useParams()
  const id = params.id as string

  const project = projects.find((p) => p.id === id)
  const [showAddEmployees, setShowAddEmployees] = useState(false)
  const [showAddEngineers, setShowAddEngineers] = useState(false)
  const [showAddTools, setShowAddTools] = useState(false)
  const [showAddMaterials, setShowAddMaterials] = useState(false)
  const [selectedEmployees, setSelectedEmployees] = useState<Array<{ employeeId: string; position: string }>>([])
  const [selectedEngineers, setSelectedEngineers] = useState<Array<{ engineerId: string; specialization: string }>>([])
  const [selectedTools, setSelectedTools] = useState<Array<{ toolId: string; quantity: number }>>([])
  const [selectedMaterials, setSelectedMaterials] = useState<Array<{ materialId: string; quantity: number }>>([])

  if (!project) {
    return <div className="text-center py-8">Project not found</div>
  }

  const assignedEmps = employees.filter((e) => project.assignedEmployees.some((ae) => ae.employeeId === e.id))
  const assignedEngs = engineers.filter((e) => project.assignedEngineers.some((ae) => ae.engineerId === e.id))
  const assignedToolsList = tools.filter((t) => project.assignedTools.some((at) => at.toolId === t.id))
  const assignedMatsList = materials.filter((m) => project.assignedMaterials.some((am) => am.materialId === m.id))

  const handleAddEmployees = () => {
    const newAssignments = [
      ...project.assignedEmployees,
      ...selectedEmployees.filter((se) => !project.assignedEmployees.some((ae) => ae.employeeId === se.employeeId)),
    ]
    updateProject(id, { assignedEmployees: newAssignments })
    setShowAddEmployees(false)
    setSelectedEmployees([])
  }

  const handleAddEngineers = () => {
    const newAssignments = [
      ...project.assignedEngineers,
      ...selectedEngineers.filter((se) => !project.assignedEngineers.some((ae) => ae.engineerId === se.engineerId)),
    ]
    updateProject(id, { assignedEngineers: newAssignments })
    setShowAddEngineers(false)
    setSelectedEngineers([])
  }

  const handleAddTools = () => {
    const current = [...project.assignedTools]
    selectedTools.forEach((newItem) => {
      const existing = current.find((item) => item.toolId === newItem.toolId)
      if (existing) {
        existing.quantity += newItem.quantity
      } else {
        current.push({ ...newItem, assignedDate: new Date().toISOString().split("T")[0] })
      }
    })
    updateProject(id, { assignedTools: current })
    setShowAddTools(false)
    setSelectedTools([])
  }

  const handleAddMaterials = () => {
    const current = [...project.assignedMaterials]
    selectedMaterials.forEach((newItem) => {
      const existing = current.find((item) => item.materialId === newItem.materialId)
      if (existing) {
        existing.quantity += newItem.quantity
      } else {
        current.push({ ...newItem, assignedDate: new Date().toISOString().split("T")[0] })
      }
    })
    updateProject(id, { assignedMaterials: current })
    setShowAddMaterials(false)
    setSelectedMaterials([])
  }

  const handleRemoveEmployee = (empId: string) => {
    updateProject(id, {
      assignedEmployees: project.assignedEmployees.filter((e) => e.employeeId !== empId),
    })
  }

  const handleRemoveEngineer = (engId: string) => {
    updateProject(id, {
      assignedEngineers: project.assignedEngineers.filter((e) => e.engineerId !== engId),
    })
  }

  const handleRemoveTool = (toolId: string) => {
    updateProject(id, {
      assignedTools: project.assignedTools.filter((t) => t.toolId !== toolId),
    })
  }

  const handleRemoveMaterial = (matId: string) => {
    updateProject(id, {
      assignedMaterials: project.assignedMaterials.filter((m) => m.materialId !== matId),
    })
  }

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Link href="/admin/projects">
            <Button variant="ghost" size="sm" className="px-2">
              <ChevronLeft className="w-4 h-4" />
            </Button>
          </Link>
          <DashboardHeader title={project.projectName} description={project.projectCode} />
        </div>
        <Button
          variant="destructive"
          size="sm"
          onClick={() => {
            if (confirm("Delete this project?")) {
              deleteProject(id)
              router.push("/admin/projects")
            }
          }}
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Delete
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Project Info */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Project Information</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Location</p>
                <p className="font-medium text-foreground">{project.location}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Client</p>
                <p className="font-medium text-foreground">{project.clientName}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Budget</p>
                <p className="font-medium text-foreground">₱{(project.budget / 1000000).toFixed(2)}M</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Status</p>
                <span
                  className={`text-xs font-medium px-2 py-1 rounded-full ${
                    project.status === "ongoing" ? "bg-green-500/10 text-green-500" : "bg-blue-500/10 text-blue-500"
                  }`}
                >
                  {project.status.replace("_", " ").toUpperCase()}
                </span>
              </div>
              <div className="col-span-1 sm:col-span-2">
                <p className="text-xs text-muted-foreground mb-1">Duration</p>
                <p className="font-medium text-foreground">
                  {new Date(project.startDate).toLocaleDateString()} - {new Date(project.endDate).toLocaleDateString()}
                </p>
              </div>
              <div className="col-span-1 sm:col-span-2">
                <p className="text-xs text-muted-foreground mb-1">Description</p>
                <p className="text-foreground text-sm">{project.description}</p>
              </div>
            </CardContent>
          </Card>

          {/* Assigned Employees */}
          <Card className="border-border bg-card">
            <CardHeader className="pb-3 flex items-center justify-between flex-row">
              <CardTitle className="text-lg">Team Members</CardTitle>
              <Button
                size="sm"
                onClick={() => setShowAddEmployees(!showAddEmployees)}
                className="bg-primary hover:bg-primary/90"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Team
              </Button>
            </CardHeader>
            <CardContent>
              {showAddEmployees && (
                <div className="mb-4 p-4 rounded-lg bg-background border border-border space-y-3">
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {employees.map((emp) => (
                      <label key={emp.id} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-card rounded">
                        <input
                          type="checkbox"
                          checked={selectedEmployees.some((se) => se.employeeId === emp.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedEmployees([
                                ...selectedEmployees,
                                { employeeId: emp.id, position: emp.position },
                              ])
                            } else {
                              setSelectedEmployees(selectedEmployees.filter((se) => se.employeeId !== emp.id))
                            }
                          }}
                        />
                        <div>
                          <p className="font-medium text-foreground text-sm">{emp.fullName}</p>
                          <p className="text-xs text-muted-foreground">{emp.position}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => {
                        const newAssignments = [
                          ...project.assignedEmployees,
                          ...selectedEmployees.filter(
                            (se) => !project.assignedEmployees.some((ae) => ae.employeeId === se.employeeId),
                          ),
                        ]
                        updateProject(id, { assignedEmployees: newAssignments })
                        setShowAddEmployees(false)
                        setSelectedEmployees([])
                      }}
                      className="bg-primary hover:bg-primary/90 text-xs"
                    >
                      Assign
                    </Button>
                    <Button
                      onClick={() => setShowAddEmployees(false)}
                      variant="outline"
                      className="bg-transparent text-xs"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {assignedEmps.length === 0 ? (
                <p className="text-muted-foreground text-sm">No team members assigned</p>
              ) : (
                <div className="space-y-2">
                  {assignedEmps.map((emp) => (
                    <div
                      key={emp.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-background border border-border"
                    >
                      <div>
                        <p className="font-medium text-foreground text-sm">{emp.fullName}</p>
                        <p className="text-xs text-muted-foreground">{emp.position}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          updateProject(id, {
                            assignedEmployees: project.assignedEmployees.filter((e) => e.employeeId !== emp.id),
                          })
                        }}
                        className="px-2 text-destructive h-8"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-border bg-card">
            <CardHeader className="pb-3 flex items-center justify-between flex-row">
              <CardTitle className="text-lg">Assigned Engineers</CardTitle>
              <Button
                size="sm"
                onClick={() => setShowAddEngineers(!showAddEngineers)}
                className="bg-primary hover:bg-primary/90"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Engineer
              </Button>
            </CardHeader>
            <CardContent>
              {showAddEngineers && (
                <div className="mb-4 p-4 rounded-lg bg-background border border-border space-y-3">
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {engineers.map((eng) => (
                      <label key={eng.id} className="flex items-center gap-3 cursor-pointer p-2 hover:bg-card rounded">
                        <input
                          type="checkbox"
                          checked={selectedEngineers.some((se) => se.engineerId === eng.id)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedEngineers([
                                ...selectedEngineers,
                                { engineerId: eng.id, specialization: eng.specialization },
                              ])
                            } else {
                              setSelectedEngineers(selectedEngineers.filter((se) => se.engineerId !== eng.id))
                            }
                          }}
                        />
                        <div>
                          <p className="font-medium text-foreground text-sm">{eng.fullName}</p>
                          <p className="text-xs text-muted-foreground">{eng.specialization}</p>
                        </div>
                      </label>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleAddEngineers} className="bg-primary hover:bg-primary/90 text-xs">
                      Assign Engineers
                    </Button>
                    <Button
                      onClick={() => setShowAddEngineers(false)}
                      variant="outline"
                      className="bg-transparent text-xs"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {assignedEngs.length === 0 ? (
                <p className="text-muted-foreground text-sm">No engineers assigned</p>
              ) : (
                <div className="space-y-2">
                  {assignedEngs.map((eng) => (
                    <div
                      key={eng.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-background border border-border"
                    >
                      <div>
                        <p className="font-medium text-foreground text-sm">{eng.fullName}</p>
                        <p className="text-xs text-muted-foreground">{eng.specialization}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleRemoveEngineer(eng.id)}
                        className="px-2 text-destructive h-8"
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assigned Tools */}
          <Card className="border-border bg-card">
            <CardHeader className="pb-3 flex items-center justify-between flex-row">
              <CardTitle className="text-lg">Tools Assigned</CardTitle>
              <Button
                size="sm"
                onClick={() => setShowAddTools(!showAddTools)}
                className="bg-primary hover:bg-primary/90"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Tools
              </Button>
            </CardHeader>
            <CardContent>
              {showAddTools && (
                <div className="mb-4 p-4 rounded-lg bg-background border border-border space-y-3">
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {tools.map((tool) => (
                      <div key={tool.id} className="flex items-end gap-3 p-2 hover:bg-card rounded">
                        <label className="flex items-center gap-2 cursor-pointer flex-1">
                          <input
                            type="checkbox"
                            checked={selectedTools.some((st) => st.toolId === tool.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedTools([...selectedTools, { toolId: tool.id, quantity: 1 }])
                              } else {
                                setSelectedTools(selectedTools.filter((st) => st.toolId !== tool.id))
                              }
                            }}
                          />
                          <div>
                            <p className="font-medium text-foreground text-sm">{tool.itemName}</p>
                            <p className="text-xs text-muted-foreground">{tool.type}</p>
                          </div>
                        </label>
                        {selectedTools.some((st) => st.toolId === tool.id) && (
                          <input
                            type="number"
                            min="1"
                            placeholder="Qty"
                            defaultValue="1"
                            className="w-16 px-2 py-1 bg-background border border-border rounded text-xs text-foreground"
                            onChange={(e) => {
                              setSelectedTools(
                                selectedTools.map((st) =>
                                  st.toolId === tool.id ? { ...st, quantity: Number(e.target.value) || 0 } : st,
                                ),
                              )
                            }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => {
                        const current = [...project.assignedTools]
                        selectedTools.forEach((newItem) => {
                          const existing = current.find((item) => item.toolId === newItem.toolId)
                          if (existing) {
                            existing.quantity += newItem.quantity
                          } else {
                            current.push({ ...newItem, assignedDate: new Date().toISOString().split("T")[0] })
                          }
                        })
                        updateProject(id, { assignedTools: current })
                        setShowAddTools(false)
                        setSelectedTools([])
                      }}
                      className="bg-primary hover:bg-primary/90 text-xs"
                    >
                      Add Tools
                    </Button>
                    <Button onClick={() => setShowAddTools(false)} variant="outline" className="bg-transparent text-xs">
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {assignedToolsList.length === 0 ? (
                <p className="text-muted-foreground text-sm">No tools assigned</p>
              ) : (
                <div className="space-y-2">
                  {assignedToolsList.map((tool) => {
                    const qty = project.assignedTools.find((at) => at.toolId === tool.id)?.quantity || 0
                    return (
                      <div
                        key={tool.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-background border border-border"
                      >
                        <div>
                          <p className="font-medium text-foreground text-sm">{tool.itemName}</p>
                          <p className="text-xs text-muted-foreground">
                            {qty} {tool.unit}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            updateProject(id, {
                              assignedTools: project.assignedTools.filter((t) => t.toolId !== tool.id),
                            })
                          }}
                          className="px-2 text-destructive h-8"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assigned Materials */}
          <Card className="border-border bg-card">
            <CardHeader className="pb-3 flex items-center justify-between flex-row">
              <CardTitle className="text-lg">Materials Assigned</CardTitle>
              <Button
                size="sm"
                onClick={() => setShowAddMaterials(!showAddMaterials)}
                className="bg-primary hover:bg-primary/90"
              >
                <Plus className="w-4 h-4 mr-1" />
                Add Materials
              </Button>
            </CardHeader>
            <CardContent>
              {showAddMaterials && (
                <div className="mb-4 p-4 rounded-lg bg-background border border-border space-y-3">
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {materials.map((material) => (
                      <div key={material.id} className="flex items-end gap-3 p-2 hover:bg-card rounded">
                        <label className="flex items-center gap-2 cursor-pointer flex-1">
                          <input
                            type="checkbox"
                            checked={selectedMaterials.some((sm) => sm.materialId === material.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedMaterials([...selectedMaterials, { materialId: material.id, quantity: 1 }])
                              } else {
                                setSelectedMaterials(selectedMaterials.filter((sm) => sm.materialId !== material.id))
                              }
                            }}
                          />
                          <div>
                            <p className="font-medium text-foreground text-sm">{material.itemName}</p>
                            <p className="text-xs text-muted-foreground">{material.type}</p>
                          </div>
                        </label>
                        {selectedMaterials.some((sm) => sm.materialId === material.id) && (
                          <input
                            type="number"
                            min="1"
                            placeholder="Qty"
                            defaultValue="1"
                            className="w-16 px-2 py-1 bg-background border border-border rounded text-xs text-foreground"
                            onChange={(e) => {
                              setSelectedMaterials(
                                selectedMaterials.map((sm) =>
                                  sm.materialId === material.id ? { ...sm, quantity: Number(e.target.value) || 0 } : sm,
                                ),
                              )
                            }}
                          />
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => {
                        const current = [...project.assignedMaterials]
                        selectedMaterials.forEach((newItem) => {
                          const existing = current.find((item) => item.materialId === newItem.materialId)
                          if (existing) {
                            existing.quantity += newItem.quantity
                          } else {
                            current.push({ ...newItem, assignedDate: new Date().toISOString().split("T")[0] })
                          }
                        })
                        updateProject(id, { assignedMaterials: current })
                        setShowAddMaterials(false)
                        setSelectedMaterials([])
                      }}
                      className="bg-primary hover:bg-primary/90 text-xs"
                    >
                      Add Materials
                    </Button>
                    <Button
                      onClick={() => setShowAddMaterials(false)}
                      variant="outline"
                      className="bg-transparent text-xs"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}

              {assignedMatsList.length === 0 ? (
                <p className="text-muted-foreground text-sm">No materials assigned</p>
              ) : (
                <div className="space-y-2">
                  {assignedMatsList.map((material) => {
                    const qty = project.assignedMaterials.find((am) => am.materialId === material.id)?.quantity || 0
                    return (
                      <div
                        key={material.id}
                        className="flex items-center justify-between p-3 rounded-lg bg-background border border-border"
                      >
                        <div>
                          <p className="font-medium text-foreground text-sm">{material.itemName}</p>
                          <p className="text-xs text-muted-foreground">
                            {qty} {material.unit}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            updateProject(id, {
                              assignedMaterials: project.assignedMaterials.filter((m) => m.materialId !== material.id),
                            })
                          }}
                          className="px-2 text-destructive h-8"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    )
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Summary Sidebar */}
        <div className="space-y-4">
          <Card className="border-border bg-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Team Members</p>
                <p className="text-2xl font-bold text-foreground">{assignedEmps.length}</p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-1">Engineers</p>
                <p className="text-2xl font-bold text-foreground">{assignedEngs.length}</p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-1">Tools</p>
                <p className="text-2xl font-bold text-foreground">{assignedToolsList.length}</p>
              </div>
              <div className="border-t border-border pt-3">
                <p className="text-xs text-muted-foreground mb-1">Materials</p>
                <p className="text-2xl font-bold text-foreground">{assignedMatsList.length}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
