import * as React from "react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { toggleSign } from "@/lib/numeric-text"

/**
 * Sizing classes belong on the wrapper, so the field keeps the place in its
 * row that the caller gave it; everything else styles the input itself.
 */
const LAYOUT = /^(?:flex-\S+|w-\S+|min-w-\S+|max-w-\S+|basis-\S+|shrink\S*|grow\S*|self-\S+)$/

export function NumericInput({
  value,
  onChange,
  className,
  min,
}: {
  value: number
  onChange: (v: number) => void
  className?: string
  min?: number
}) {
  const [text, setText] = React.useState(String(value))
  const inputRef = React.useRef<HTMLInputElement>(null)

  React.useEffect(() => {
    if (parseFloat(text) !== value) setText(String(value))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value])

  const commit = () => {
    const parsed = parseFloat(text)
    if (!isNaN(parsed)) {
      const clamped = min !== undefined ? Math.max(min, parsed) : parsed
      onChange(clamped)
      if (clamped !== parsed) setText(String(clamped))
    } else {
      setText(String(value))
    }
  }

  const handleChange = (newText: string) => {
    setText(newText)
    const parsed = parseFloat(newText)
    if (!isNaN(parsed)) {
      const clamped = min !== undefined ? Math.max(min, parsed) : parsed
      onChange(clamped)
    }
  }

  // Phone number pads (iOS decimal pad, several Android keyboards) have no
  // minus key, so a touch screen gets a ± key inside the field. Only offered
  // where a negative value can be kept: a field clamped at min ≥ 0 has none.
  const signed = min === undefined || min < 0
  const tokens = (className ?? "").split(/\s+/).filter(Boolean)
  const layout = tokens.filter((t) => LAYOUT.test(t)).join(" ")

  return (
    <div className={cn("relative", layout)}>
      {signed && (
        <button
          type="button"
          tabIndex={-1}
          aria-label="Change sign"
          title="Change sign (+/−)"
          // Keep focus (and the keyboard) on the field.
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            const next = toggleSign(text)
            handleChange(next)
            const el = inputRef.current
            if (el && document.activeElement === el) {
              requestAnimationFrame(() => el.setSelectionRange(next.length, next.length))
            }
          }}
          className="hidden pointer-coarse:flex absolute inset-y-0 left-0 z-10 w-7 items-center justify-center rounded-l-md border-r border-gray-200 font-mono text-sm text-gray-500 active:bg-gray-100"
        >
          ±
        </button>
      )}
      <Input
        ref={inputRef}
        type="text"
        inputMode="decimal"
        value={text}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => { if (e.key === "Enter") { e.currentTarget.blur() } }}
        className={cn(className, "w-full", signed && "pointer-coarse:pl-8")}
      />
    </div>
  )
}
