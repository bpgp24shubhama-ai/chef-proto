import { useState } from 'react'
import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import PRESETS from '../presets'

const transition = { duration: 0.2, ease: 'easeOut' }

function IntentScreen({
  promptText,
  setPromptText,
  selectedPreset,
  setSelectedPreset,
  onGenerate,
}) {
  const [loading, setLoading] = useState(false)

  const handleChipClick = (index) => {
    setSelectedPreset(index)
    setPromptText(PRESETS[index].prompt)
  }

  const handleTextChange = (e) => {
    setPromptText(e.target.value)
    setSelectedPreset(null)
  }

  const handleGenerate = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      onGenerate()
    }, 2000)
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={transition}
        className="flex flex-col items-center"
        style={{ paddingTop: 64, paddingBottom: 100 }}
      >
        <div style={{ width: '100%', maxWidth: 720, padding: '0 24px' }}>
          {/* Eyebrow */}
          <p className="eyebrow">New Cookbook</p>

          {/* Headline */}
          <h1
            className="font-semibold"
            style={{
              fontSize: 28,
              color: 'var(--color-navy)',
              marginBottom: 24,
            }}
          >
            Describe what you need
          </h1>

          {/* Textarea */}
          <textarea
            id="intent-textarea"
            aria-label="Describe what you want your cookbook to do"
            value={promptText}
            onChange={handleTextChange}
            placeholder="e.g., Install nginx, configure TLS, reload on config change…"
            rows={6}
            style={{
              width: '100%',
              padding: 16,
              borderRadius: 8,
              border: '1px solid var(--color-card-border)',
              fontFamily: 'var(--font-family-sans)',
              fontSize: 15,
              lineHeight: 1.6,
              color: 'var(--color-text-dark)',
              resize: 'vertical',
              outline: 'none',
              transition: 'border-color 0.15s ease',
            }}
            onFocus={(e) =>
              (e.target.style.borderColor = 'var(--color-orange)')
            }
            onBlur={(e) =>
              (e.target.style.borderColor = 'var(--color-card-border)')
            }
          />

          {/* Preset label */}
          <p
            style={{
              fontSize: 12,
              color: 'var(--color-text-muted)',
              marginTop: 16,
              marginBottom: 10,
            }}
          >
            Start with an example:
          </p>

          {/* Preset chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 32 }}>
            {PRESETS.map((preset, i) => (
              <button
                key={i}
                id={`preset-chip-${i}`}
                aria-label={`Use preset: ${preset.chipTitle}`}
                className={`chip ${selectedPreset === i ? 'chip--active' : ''}`}
                onClick={() => handleChipClick(i)}
              >
                {preset.chipTitle}
              </button>
            ))}
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <button
              id="generate-btn"
              className="btn-primary"
              disabled={!promptText.trim()}
              onClick={handleGenerate}
            >
              Generate cookbook
            </button>

            <div className="tooltip-wrapper">
              <button className="btn-secondary" disabled>
                Import Ansible playbook
              </button>
              <span className="tooltip-text">Coming in v1.1</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Loading overlay */}
      {loading && (
        <div className="loading-overlay">
          <div className="spinner" />
          <p className="loading-overlay__text">Generating your cookbook…</p>
        </div>
      )}
    </>
  )
}

export default IntentScreen
