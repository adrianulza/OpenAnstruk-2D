import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Grid3X3, Loader2 } from "lucide-react"
import type { UnitSettings } from "@/lib/units"
import { SettingsPanel } from "@/components/settings-panel"
import type { AnalysisStatus } from "@/lib/analysis-diagnostics"

interface StatusBarProps {
  nodes: number
  members: number
  status: AnalysisStatus
  /** An analysis is running in the worker. Shown only if it lasts > 150 ms. */
  analysing?: boolean
  onStatusClick?: () => void
  unitSettings: UnitSettings
  showDimensions: boolean
  cursorX: number
  cursorY: number
  snapToGrid: boolean
  onSnapToGridChange: (v: boolean) => void
  snapToNode: boolean
  onSnapToNodeChange: (v: boolean) => void
  adaptiveView: boolean
  onAdaptiveViewChange: (v: boolean) => void
  shearDeformation: boolean
  onShearDeformationChange: (v: boolean) => void
  extrudedSections: boolean
  onExtrudedSectionsChange: (v: boolean) => void
  onUnitSettingsChange: (next: UnitSettings) => void
  onToggleDimensions: () => void
  showSectionLabels: boolean
  onToggleSectionLabels: () => void
  showNodeIds: boolean
  onToggleNodeIds: () => void
  showMemberIds: boolean
  onToggleMemberIds: () => void
  showLocalAxes: boolean
  onToggleLocalAxes: () => void
}

const STATUS_STYLE: Record<AnalysisStatus, { text: string; bg: string; label: string }> = {
  determinate:   { text: "text-[#16a34a]", bg: "bg-[#16a34a]", label: "DETERMINATE" },
  indeterminate: { text: "text-[#d97706]", bg: "bg-[#d97706]", label: "INDETERMINATE" },
  unstable:      { text: "text-[#dc2626]", bg: "bg-[#dc2626]", label: "UNSTABLE" },
}

export function StatusBar({
  nodes,
  members,
  status,
  onStatusClick,
  analysing = false,
  unitSettings,
  showDimensions,
  cursorX,
  cursorY,
  snapToGrid,
  onSnapToGridChange,
  snapToNode,
  onSnapToNodeChange,
  adaptiveView,
  onAdaptiveViewChange,
  shearDeformation,
  onShearDeformationChange,
  extrudedSections,
  onExtrudedSectionsChange,
  onUnitSettingsChange,
  onToggleDimensions,
  showSectionLabels,
  onToggleSectionLabels,
  showNodeIds,
  onToggleNodeIds,
  showMemberIds,
  onToggleMemberIds,
  showLocalAxes,
  onToggleLocalAxes,
}: StatusBarProps) {
  const lenUnit = unitSettings.length
  const coordScale = lenUnit === "mm" ? 1000 : 1
  const statusStyle = STATUS_STYLE[status]

  return (
    // Phones get a 28px band, below the 44px top bar. Below md (portrait, and
    // small landscape phones) the full labels need ~600px, so the band drops
    // to N / M / status dot / X Y / settings icon — it used to run 140px off a
    // portrait screen, taking Settings with it. Nothing may wrap: a wrapped
    // label overflowed the band's height.
    //
    // ⚠ "Phone" is a touch screen, not a width: a phone in landscape can report
    // 1100px and got the desktop band. And on a touch screen the band takes
    // the canvas grey, not white — Android Chrome paints the gesture-bar strip
    // below the page in the page's bottom colour, so a white band merged with
    // it into one tall white block.
    <footer className="h-9 max-lg:h-7 pointer-coarse:h-7 bg-white pointer-coarse:bg-[#F0F2F5] border-t border-gray-200 flex items-center px-4 max-md:px-2 text-xs max-lg:text-[11px] pointer-coarse:text-[11px] whitespace-nowrap overflow-hidden">
      {/* Left section - Model info */}
      <div className="flex items-center gap-6 max-lg:gap-4 max-md:gap-2.5 text-[#1e293b]">
        <span title={`${nodes} nodes`}>
          <span className="text-gray-500 max-md:hidden">NODES:</span>
          <span className="text-gray-500 md:hidden">N</span>{" "}
          <span className="font-medium">{nodes}</span>
        </span>
        <span title={`${members} members`}>
          <span className="text-gray-500 max-md:hidden">MEMBERS:</span>
          <span className="text-gray-500 md:hidden">M</span>{" "}
          <span className="font-medium">{members}</span>
        </span>
        <span className="flex items-center gap-1.5">
          <span className="text-gray-500 max-md:hidden">STATUS:</span>
          <button
            type="button"
            onClick={onStatusClick}
            aria-label={`Status: ${statusStyle.label.toLowerCase()} — view analysis issues`}
            className={cn(
              "flex items-center gap-1 font-medium rounded px-1 -mx-1 max-md:p-1.5 max-md:-m-1.5",
              "hover:bg-gray-100 transition-colors cursor-pointer",
              statusStyle.text,
            )}
            title={`${statusStyle.label} — click to view analysis issues`}
          >
            <span className={cn("w-2 h-2 rounded-full", statusStyle.bg)} />
            <span className="max-md:hidden">{statusStyle.label}</span>
          </button>
          {/* A short run should not flash a chip: it fades in only after 150 ms. */}
          {analysing && (
            <span
              className="flex items-center gap-1 font-medium text-[#2563eb] opacity-0"
              style={{ animation: "analysing-in 0s linear 150ms forwards" }}
              role="status"
              aria-label="Analysing"
            >
              <Loader2 size={12} className="animate-spin" />
              <span className="max-md:hidden">ANALYSING…</span>
            </span>
          )}
        </span>
      </div>

      <div className="flex-1 min-w-2" />

      {/* Right section - Controls */}
      <div className="flex items-center gap-4 max-md:gap-1.5">
        <div className="flex items-center gap-3 max-md:gap-2 font-mono text-[#1e293b]">
          <span>
            <span className="text-gray-400">X<span className="max-md:hidden">:</span></span>{" "}
            {(cursorX * coordScale).toFixed(lenUnit === "mm" ? 0 : 3)}
            <span className="max-md:hidden"> {lenUnit}</span>
          </span>
          <span>
            <span className="text-gray-400">Y<span className="max-md:hidden">:</span></span>{" "}
            {(cursorY * coordScale).toFixed(lenUnit === "mm" ? 0 : 3)} {lenUnit}
          </span>
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="ghost"
              size="sm"
              aria-label="Settings"
              className="h-7 max-lg:h-6 pointer-coarse:h-6 px-2 max-md:px-1.5 text-xs max-lg:text-[11px] pointer-coarse:text-[11px] text-gray-500 hover:bg-gray-100 gap-1.5"
            >
              <Grid3X3 size={14} />
              <span className="max-md:hidden">Settings</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent side="top" align="end" collisionPadding={8} className="w-56 p-0 max-h-[80dvh] overflow-y-auto">
            <SettingsPanel
              unitSettings={unitSettings}
              onUnitSettingsChange={onUnitSettingsChange}
              showDimensions={showDimensions}
              onToggleDimensions={onToggleDimensions}
              showSectionLabels={showSectionLabels}
              onToggleSectionLabels={onToggleSectionLabels}
              showNodeIds={showNodeIds}
              onToggleNodeIds={onToggleNodeIds}
              showMemberIds={showMemberIds}
              onToggleMemberIds={onToggleMemberIds}
              showLocalAxes={showLocalAxes}
              onToggleLocalAxes={onToggleLocalAxes}
              snapToGrid={snapToGrid}
              onSnapToGridChange={onSnapToGridChange}
              snapToNode={snapToNode}
              onSnapToNodeChange={onSnapToNodeChange}
              adaptiveView={adaptiveView}
              onAdaptiveViewChange={onAdaptiveViewChange}
              shearDeformation={shearDeformation}
              onShearDeformationChange={onShearDeformationChange}
              extrudedSections={extrudedSections}
              onExtrudedSectionsChange={onExtrudedSectionsChange}
            />
          </PopoverContent>
        </Popover>
      </div>
    </footer>
  )
}