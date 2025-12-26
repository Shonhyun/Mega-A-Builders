"use client"

import { Suspense, useState } from "react"
import { DashboardHeader } from "@/components/dashboard-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useData } from "@/lib/data-context"
import { Trash2, Edit, Plus, Search, Wrench, Package, X, Save, Calendar, FileText } from "lucide-react"
import { Tool, Material } from "@/lib/types"

type TabType = "tools" | "materials"

function ToolsMaterialsContent() {
  const { tools, materials, addTool, updateTool, deleteTool, addMaterial, updateMaterial, deleteMaterial } = useData()
  const [activeTab, setActiveTab] = useState<TabType>("tools")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null)
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null)
  const [isToolModalOpen, setIsToolModalOpen] = useState(false)
  const [isMaterialModalOpen, setIsMaterialModalOpen] = useState(false)
  const [isViewMode, setIsViewMode] = useState(false)
  const [isAddMode, setIsAddMode] = useState(false)

  const [toolFormData, setToolFormData] = useState<Tool>({
    id: "",
    toolName: "",
    type: "",
    totalQuantity: 0,
    availableQuantity: 0,
    unit: "pcs",
    condition: "good",
    status: "available",
    purchaseDate: new Date().toISOString().split("T")[0],
    notes: "",
  })

  const [materialFormData, setMaterialFormData] = useState<Material>({
    id: "",
    materialName: "",
    type: "",
    totalQuantity: 0,
    availableQuantity: 0,
    unit: "bags",
    costPerUnit: 0,
    supplier: "",
    status: "available",
    notes: "",
  })

  const filteredTools = (tools || []).filter((tool) => {
    if (!tool) return false
    const toolName = tool.toolName ? tool.toolName.toLowerCase() : ""
    const type = tool.type ? tool.type.toLowerCase() : ""
    const search = searchTerm.toLowerCase()
    return toolName.includes(search) || type.includes(search)
  })

  const filteredMaterials = (materials || []).filter((mat) => {
    if (!mat) return false
    const materialName = mat.materialName ? mat.materialName.toLowerCase() : ""
    const type = mat.type ? mat.type.toLowerCase() : ""
    const search = searchTerm.toLowerCase()
    return materialName.includes(search) || type.includes(search)
  })

  const handleToolClick = (tool: Tool) => {
    setToolFormData(tool)
    setSelectedTool(tool)
    setIsViewMode(true)
    setIsAddMode(false)
    setIsToolModalOpen(true)
  }

  const handleMaterialClick = (material: Material) => {
    setMaterialFormData(material)
    setSelectedMaterial(material)
    setIsViewMode(true)
    setIsAddMode(false)
    setIsMaterialModalOpen(true)
  }

  const handleAddNewTool = () => {
    setToolFormData({
      id: "",
      toolName: "",
      type: "",
      totalQuantity: 0,
      availableQuantity: 0,
      unit: "pcs",
      condition: "good",
      status: "available",
      purchaseDate: new Date().toISOString().split("T")[0],
      notes: "",
    })
    setIsAddMode(true)
    setIsViewMode(false)
    setIsToolModalOpen(true)
  }

  const handleAddNewMaterial = () => {
    setMaterialFormData({
      id: "",
      materialName: "",
      type: "",
      totalQuantity: 0,
      availableQuantity: 0,
      unit: "bags",
      costPerUnit: 0,
      supplier: "",
      status: "available",
      notes: "",
    })
    setIsAddMode(true)
    setIsViewMode(false)
    setIsMaterialModalOpen(true)
  }

  const handleToolChange = (field: keyof Tool, value: string | number) => {
    setToolFormData({ ...toolFormData, [field]: value })
  }

  const handleMaterialChange = (field: keyof Material, value: string | number) => {
    setMaterialFormData({ ...materialFormData, [field]: value })
  }

  const handleSaveTool = () => {
    if (isAddMode) {
      const newTool = { ...toolFormData, id: `TOOL${Date.now()}` }
      addTool(newTool)
    } else {
      updateTool(toolFormData.id, toolFormData)
    }
    setIsToolModalOpen(false)
  }

  const handleSaveMaterial = () => {
    if (isAddMode) {
      const newMaterial = { ...materialFormData, id: `MAT${Date.now()}` }
      addMaterial(newMaterial)
    } else {
      updateMaterial(materialFormData.id, materialFormData)
    }
    setIsMaterialModalOpen(false)
  }

  const handleDeleteTool = () => {
    if (confirm("Are you sure you want to delete this tool?")) {
      deleteTool(toolFormData.id)
      setIsToolModalOpen(false)
    }
  }

  const handleDeleteMaterial = () => {
    if (confirm("Are you sure you want to delete this material?")) {
      deleteMaterial(materialFormData.id)
      setIsMaterialModalOpen(false)
    }
  }

  return (
    <>
      <DashboardHeader
        title="Tools & Materials"
        description="Manage construction tools and materials inventory for project sites"
      />

      <Card className="border-border bg-card mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="text-sm font-medium block mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-5 h-5 text-muted-foreground" />
                <Input
                  placeholder="Search by name or type..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-background border-border"
                />
              </div>
            </div>
            <Button
              onClick={activeTab === "tools" ? handleAddNewTool : handleAddNewMaterial}
              className="bg-primary hover:bg-primary/90 w-full md:w-auto"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add {activeTab === "tools" ? "Tool" : "Material"}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b border-border">
        <button
          onClick={() => setActiveTab("tools")}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === "tools" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
          }`}
        >
          Tools
        </button>
        <button
          onClick={() => setActiveTab("materials")}
          className={`px-4 py-2 font-medium text-sm border-b-2 transition-colors ${
            activeTab === "materials" ? "border-primary text-primary" : "border-transparent text-muted-foreground"
          }`}
        >
          Materials
        </button>
      </div>

      {/* Tools Grid */}
      {activeTab === "tools" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredTools.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <Wrench className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No tools found</p>
            </div>
          ) : (
            filteredTools.map((tool) => (
              <Card
                key={tool.id}
                onClick={() => handleToolClick(tool)}
                className="border-border bg-card hover:shadow-lg hover:border-amber-500/50 transition-all duration-200 cursor-pointer group"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/10 to-orange-500/10 group-hover:from-amber-500/20 group-hover:to-orange-500/20 transition-colors">
                      <Wrench className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                    </div>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        tool.status === "available"
                          ? "bg-green-500/10 text-green-500"
                          : tool.status === "in_use"
                            ? "bg-blue-500/10 text-blue-500"
                            : "bg-yellow-500/10 text-yellow-500"
                      }`}
                    >
                      {tool.status.replace("_", " ").toUpperCase()}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-1">{tool.toolName}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{tool.type}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Quantity:</span>
                    <span className="font-semibold text-foreground">
                      {tool.totalQuantity} {tool.unit}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-1">
                    <span className="text-muted-foreground">Available:</span>
                    <span className="font-semibold text-foreground">
                      {tool.availableQuantity} {tool.unit}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Materials Grid */}
      {activeTab === "materials" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredMaterials.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No materials found</p>
            </div>
          ) : (
            filteredMaterials.map((material) => (
              <Card
                key={material.id}
                onClick={() => handleMaterialClick(material)}
                className="border-border bg-card hover:shadow-lg hover:border-emerald-500/50 transition-all duration-200 cursor-pointer group"
              >
                <CardContent className="p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/10 to-green-500/10 group-hover:from-emerald-500/20 group-hover:to-green-500/20 transition-colors">
                      <Package className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full ${
                        material.status === "available"
                          ? "bg-green-500/10 text-green-500"
                          : material.status === "in_use"
                            ? "bg-blue-500/10 text-blue-500"
                            : "bg-red-500/10 text-red-500"
                      }`}
                    >
                      {material.status.replace("_", " ").toUpperCase()}
                    </span>
                  </div>
                  <h3 className="font-semibold text-foreground mb-2 line-clamp-1">{material.materialName}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{material.type}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Quantity:</span>
                    <span className="font-semibold text-foreground">
                      {material.totalQuantity} {material.unit}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-1">
                    <span className="text-muted-foreground">Available:</span>
                    <span className="font-semibold text-foreground">
                      {material.availableQuantity} {material.unit}
                    </span>
                  </div>
                  {material.costPerUnit && (
                    <div className="flex items-center justify-between text-sm mt-1">
                      <span className="text-muted-foreground">Cost/Unit:</span>
                      <span className="font-semibold text-foreground">₱{material.costPerUnit}</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Tool Modal */}
      {isToolModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-b border-border p-6 flex items-center justify-between backdrop-blur-md z-10">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-amber-500/20 to-orange-500/20">
                  <Wrench className="w-6 h-6 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    {isAddMode ? "Add New Tool" : isViewMode ? "Tool Details" : "Edit Tool"}
                  </h2>
                  {!isAddMode && <p className="text-sm text-muted-foreground">ID: {toolFormData.id}</p>}
                </div>
              </div>
              <button
                onClick={() => setIsToolModalOpen(false)}
                className="p-2 hover:bg-background/50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {isViewMode ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Wrench className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Tool Name</p>
                    </div>
                    <p className="text-sm font-bold text-foreground">{toolFormData.toolName}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Type</p>
                    </div>
                    <p className="text-sm font-bold text-foreground">{toolFormData.type}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Total Quantity</p>
                    </div>
                    <p className="text-sm font-bold text-foreground">
                      {toolFormData.totalQuantity} {toolFormData.unit}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Available Quantity</p>
                    </div>
                    <p className="text-sm font-bold text-foreground">
                      {toolFormData.availableQuantity} {toolFormData.unit}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Condition</p>
                    </div>
                    <p className="text-sm font-bold text-foreground capitalize">{toolFormData.condition}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Status</p>
                    </div>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full inline-block ${
                        toolFormData.status === "available"
                          ? "bg-green-500/10 text-green-500"
                          : toolFormData.status === "in_use"
                            ? "bg-blue-500/10 text-blue-500"
                            : "bg-yellow-500/10 text-yellow-500"
                      }`}
                    >
                      {toolFormData.status.replace("_", " ").toUpperCase()}
                    </span>
                  </div>

                  {toolFormData.purchaseDate && (
                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Purchase Date</p>
                      </div>
                      <p className="text-sm font-bold text-foreground">
                        {new Date(toolFormData.purchaseDate).toLocaleDateString()}
                      </p>
                    </div>
                  )}

                  {toolFormData.notes && (
                    <div className="p-4 rounded-xl bg-background/50 border border-border/50 md:col-span-2">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Notes</p>
                      </div>
                      <p className="text-sm text-foreground">{toolFormData.notes}</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold block mb-2">Tool Name</label>
                    <Input
                      value={toolFormData.toolName}
                      onChange={(e) => handleToolChange("toolName", e.target.value)}
                      placeholder="Enter tool name"
                      className="bg-background border-border h-11"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold block mb-2">Type</label>
                      <Input
                        value={toolFormData.type}
                        onChange={(e) => handleToolChange("type", e.target.value)}
                        placeholder="Enter type"
                        className="bg-background border-border h-11"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold block mb-2">Unit</label>
                      <select
                        value={toolFormData.unit}
                        onChange={(e) => handleToolChange("unit", e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-border bg-background text-foreground"
                      >
                        <option value="pcs">Pieces</option>
                        <option value="sets">Sets</option>
                        <option value="units">Units</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold block mb-2">Total Quantity</label>
                      <Input
                        type="number"
                        value={toolFormData.totalQuantity}
                        onChange={(e) => handleToolChange("totalQuantity", Number(e.target.value))}
                        placeholder="Enter total quantity"
                        className="bg-background border-border h-11"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold block mb-2">Available Quantity</label>
                      <Input
                        type="number"
                        value={toolFormData.availableQuantity}
                        onChange={(e) => handleToolChange("availableQuantity", Number(e.target.value))}
                        placeholder="Enter available quantity"
                        className="bg-background border-border h-11"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold block mb-2">Condition</label>
                      <select
                        value={toolFormData.condition}
                        onChange={(e) => handleToolChange("condition", e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-border bg-background text-foreground"
                      >
                        <option value="excellent">Excellent</option>
                        <option value="good">Good</option>
                        <option value="fair">Fair</option>
                        <option value="poor">Poor</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-sm font-semibold block mb-2">Status</label>
                      <select
                        value={toolFormData.status}
                        onChange={(e) => handleToolChange("status", e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-border bg-background text-foreground"
                      >
                        <option value="available">Available</option>
                        <option value="in_use">In Use</option>
                        <option value="maintenance">Maintenance</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold block mb-2">Purchase Date</label>
                    <Input
                      type="date"
                      value={toolFormData.purchaseDate}
                      onChange={(e) => handleToolChange("purchaseDate", e.target.value)}
                      className="bg-background border-border h-11"
                    />
                  </div>

                  <div>
                    <label className="text-sm font-semibold block mb-2">Notes</label>
                    <textarea
                      value={toolFormData.notes}
                      onChange={(e) => handleToolChange("notes", e.target.value)}
                      placeholder="Enter any additional notes"
                      rows={3}
                      className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground resize-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 border-t border-border p-4 bg-card/95 backdrop-blur-sm flex gap-3 justify-end">
              {isViewMode ? (
                <>
                  <Button onClick={() => setIsViewMode(false)} className="bg-primary hover:bg-primary/90">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    onClick={handleDeleteTool}
                    variant="destructive"
                    className="bg-destructive hover:bg-destructive/90"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </>
              ) : (
                <>
                  <Button onClick={() => setIsToolModalOpen(false)} variant="outline" className="border-border">
                    Cancel
                  </Button>
                  <Button onClick={handleSaveTool} className="bg-primary hover:bg-primary/90">
                    <Save className="w-4 h-4 mr-2" />
                    {isAddMode ? "Create Tool" : "Save Changes"}
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Material Modal */}
      {isMaterialModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-br from-emerald-500/10 to-green-500/10 border-b border-border p-6 flex items-center justify-between backdrop-blur-md z-10">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-emerald-500/20 to-green-500/20">
                  <Package className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground">
                    {isAddMode ? "Add New Material" : isViewMode ? "Material Details" : "Edit Material"}
                  </h2>
                  {!isAddMode && <p className="text-sm text-muted-foreground">ID: {materialFormData.id}</p>}
                </div>
              </div>
              <button
                onClick={() => setIsMaterialModalOpen(false)}
                className="p-2 hover:bg-background/50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {isViewMode ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Package className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Material Name</p>
                    </div>
                    <p className="text-sm font-bold text-foreground">{materialFormData.materialName}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Type</p>
                    </div>
                    <p className="text-sm font-bold text-foreground">{materialFormData.type}</p>
                  </div>

                  <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Total Quantity</p>
                    </div>
                    <p className="text-sm font-bold text-foreground">
                      {materialFormData.totalQuantity} {materialFormData.unit}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Available Quantity</p>
                    </div>
                    <p className="text-sm font-bold text-foreground">
                      {materialFormData.availableQuantity} {materialFormData.unit}
                    </p>
                  </div>

                  {materialFormData.costPerUnit !== undefined && (
                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Cost per Unit</p>
                      </div>
                      <p className="text-sm font-bold text-foreground">₱{materialFormData.costPerUnit?.toLocaleString()}</p>
                    </div>
                  )}

                  {materialFormData.supplier && (
                    <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Supplier</p>
                      </div>
                      <p className="text-sm font-bold text-foreground">{materialFormData.supplier}</p>
                    </div>
                  )}

                  <div className="p-4 rounded-xl bg-background/50 border border-border/50">
                    <div className="flex items-center gap-2 mb-2">
                      <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                      <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Status</p>
                    </div>
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full inline-block ${
                        materialFormData.status === "available"
                          ? "bg-green-500/10 text-green-500"
                          : materialFormData.status === "in_use"
                            ? "bg-blue-500/10 text-blue-500"
                            : "bg-red-500/10 text-red-500"
                      }`}
                    >
                      {materialFormData.status.replace("_", " ").toUpperCase()}
                    </span>
                  </div>

                  {materialFormData.notes && (
                    <div className="p-4 rounded-xl bg-background/50 border border-border/50 md:col-span-2">
                      <div className="flex items-center gap-2 mb-2">
                        <FileText className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                        <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wide">Notes</p>
                      </div>
                      <p className="text-sm text-foreground">{materialFormData.notes}</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-semibold block mb-2">Material Name</label>
                    <Input
                      value={materialFormData.materialName}
                      onChange={(e) => handleMaterialChange("materialName", e.target.value)}
                      placeholder="Enter material name"
                      className="bg-background border-border h-11"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold block mb-2">Type</label>
                      <Input
                        value={materialFormData.type}
                        onChange={(e) => handleMaterialChange("type", e.target.value)}
                        placeholder="Enter type"
                        className="bg-background border-border h-11"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold block mb-2">Unit</label>
                      <select
                        value={materialFormData.unit}
                        onChange={(e) => handleMaterialChange("unit", e.target.value)}
                        className="w-full h-11 px-3 rounded-lg border border-border bg-background text-foreground"
                      >
                        <option value="bags">Bags</option>
                        <option value="pcs">Pieces</option>
                        <option value="kg">Kilograms</option>
                        <option value="liters">Liters</option>
                        <option value="cubic_meters">Cubic Meters</option>
                        <option value="gallons">Gallons</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold block mb-2">Total Quantity</label>
                      <Input
                        type="number"
                        value={materialFormData.totalQuantity}
                        onChange={(e) => handleMaterialChange("totalQuantity", Number(e.target.value))}
                        placeholder="Enter total quantity"
                        className="bg-background border-border h-11"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold block mb-2">Available Quantity</label>
                      <Input
                        type="number"
                        value={materialFormData.availableQuantity}
                        onChange={(e) => handleMaterialChange("availableQuantity", Number(e.target.value))}
                        placeholder="Enter available quantity"
                        className="bg-background border-border h-11"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-semibold block mb-2">Cost per Unit (₱)</label>
                      <Input
                        type="number"
                        value={materialFormData.costPerUnit || ""}
                        onChange={(e) => handleMaterialChange("costPerUnit", e.target.value ? Number(e.target.value) : 0)}
                        placeholder="Enter cost per unit"
                        className="bg-background border-border h-11"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-semibold block mb-2">Supplier</label>
                      <Input
                        value={materialFormData.supplier || ""}
                        onChange={(e) => handleMaterialChange("supplier", e.target.value)}
                        placeholder="Enter supplier name"
                        className="bg-background border-border h-11"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-semibold block mb-2">Status</label>
                    <select
                      value={materialFormData.status}
                      onChange={(e) => handleMaterialChange("status", e.target.value)}
                      className="w-full h-11 px-3 rounded-lg border border-border bg-background text-foreground"
                    >
                      <option value="available">Available</option>
                      <option value="in_use">In Use</option>
                      <option value="low_stock">Low Stock</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-semibold block mb-2">Notes</label>
                    <textarea
                      value={materialFormData.notes}
                      onChange={(e) => handleMaterialChange("notes", e.target.value)}
                      placeholder="Enter any additional notes"
                      rows={3}
                      className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground resize-none"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="sticky bottom-0 border-t border-border p-4 bg-card/95 backdrop-blur-sm flex gap-3 justify-end">
              {isViewMode ? (
                <>
                  <Button onClick={() => setIsViewMode(false)} className="bg-primary hover:bg-primary/90">
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    onClick={handleDeleteMaterial}
                    variant="destructive"
                    className="bg-destructive hover:bg-destructive/90"
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </>
              ) : (
                <>
                  <Button onClick={() => setIsMaterialModalOpen(false)} variant="outline" className="border-border">
                    Cancel
                  </Button>
                  <Button onClick={handleSaveMaterial} className="bg-primary hover:bg-primary/90">
                    <Save className="w-4 h-4 mr-2" />
                    {isAddMode ? "Create Material" : "Save Changes"}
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

export default function ToolsMaterialsPage() {
  return (
    <Suspense fallback={null}>
      <ToolsMaterialsContent />
    </Suspense>
  )
}
