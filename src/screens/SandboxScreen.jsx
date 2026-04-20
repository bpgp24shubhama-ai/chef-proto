import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, GitPullRequest } from 'lucide-react'

const transition = { duration: 0.2, ease: 'easeOut' }

/** Stagger delays for each test (ms). */
const TEST_DELAYS = [600, 1100, 1600, 2100, 2600]

function SandboxScreen({
  preset,
  testsComplete,
  setTestsComplete,
  onBack,
  onOpenPR,
}) {
  const [passedTests, setPassedTests] = useState([])

  useEffect(() => {
    // Reset on mount
    setPassedTests([])
    const timers = []

    preset.tests.forEach((_, i) => {
      const t = setTimeout(() => {
        setPassedTests((prev) => {
          const next = [...prev, i]
          if (next.length === preset.tests.length) {
            // Small extra delay before marking complete
            setTimeout(() => setTestsComplete(true), 200)
          }
          return next
        })
      }, TEST_DELAYS[i])
      timers.push(t)
    })

    return () => timers.forEach(clearTimeout)
  }, [preset, setTestsComplete])

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={transition}
      className="flex flex-col items-center"
      style={{ paddingTop: 48, paddingBottom: 100, padding: '48px 24px 100px' }}
    >
      <div style={{ width: '100%', maxWidth: 720 }}>
        {/* ── Section A — Test Runner ──────────────────────────── */}
        <div className="card card-accent" style={{ marginBottom: 24 }}>
          <p className="eyebrow">Test Kitchen &middot; Opsmith Sandbox</p>
          <h2
            className="font-semibold"
            style={{
              fontSize: 18,
              color: 'var(--color-navy)',
              marginBottom: 20,
            }}
          >
            Running tests on ephemeral Ubuntu 22.04…
          </h2>

          {/* Test list */}
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {preset.tests.map((test, i) => {
              const passed = passedTests.includes(i)
              return (
                <li
                  key={i}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '10px 0',
                    borderBottom:
                      i < preset.tests.length - 1
                        ? '1px solid var(--color-card-border)'
                        : 'none',
                    fontSize: 14,
                    color: passed
                      ? 'var(--color-text-dark)'
                      : 'var(--color-text-muted)',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {passed ? (
                    <CheckCircle2
                      size={18}
                      style={{ color: 'var(--color-success)', flexShrink: 0 }}
                    />
                  ) : (
                    <div className="spinner-sm" style={{ flexShrink: 0 }} />
                  )}
                  <span>{test}</span>
                </li>
              )
            })}
          </ul>

          {/* Success banner */}
          <AnimatePresence>
            {testsComplete && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                style={{
                  marginTop: 16,
                  background: 'rgba(30, 162, 89, 0.1)',
                  borderLeft: '4px solid var(--color-success)',
                  borderRadius: 6,
                  padding: '12px 16px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  color: 'var(--color-success)',
                  fontWeight: 600,
                  fontSize: 14,
                }}
              >
                <CheckCircle2 size={16} />
                All tests passed
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Section B — Pull Request Preview ─────────────────── */}
        <AnimatePresence>
          {testsComplete && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1, ease: 'easeOut' }}
            >
              <div className="card card-accent">
                {/* Repo + branch */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    marginBottom: 12,
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <GitPullRequest
                      size={16}
                      style={{ color: 'var(--color-orange)' }}
                    />
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: 'var(--color-navy)',
                      }}
                    >
                      {preset.prRepo}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-family-mono)',
                      fontSize: 11,
                      background: 'var(--color-card-bg)',
                      border: '1px solid var(--color-card-border)',
                      borderRadius: 4,
                      padding: '2px 8px',
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {preset.prBranch}
                  </span>
                </div>

                {/* PR title */}
                <p
                  style={{
                    fontSize: 16,
                    fontWeight: 600,
                    color: 'var(--color-text-dark)',
                    marginBottom: 8,
                  }}
                >
                  {preset.prTitle}
                </p>

                {/* PR description */}
                <p
                  style={{
                    fontSize: 14,
                    color: 'var(--color-text-muted)',
                    lineHeight: 1.6,
                    marginBottom: 12,
                  }}
                >
                  {preset.plainEnglish.split('. ').slice(0, 2).join('. ')}.
                  <br />
                  Generated by Opsmith CookCraft. All {preset.tests.length}{' '}
                  sandbox tests passed.
                </p>

                {/* Metadata row */}
                <p
                  style={{
                    fontSize: 12,
                    color: 'var(--color-text-muted)',
                  }}
                >
                  1 file changed · +{preset.prLinesAdded} −
                  {preset.prLinesRemoved} · authored by CookCraft
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Sticky action bar ─────────────────────────────────── */}
      <div className="action-bar">
        <button id="sandbox-back-btn" className="btn-ghost" onClick={onBack}>
          ← Back to code
        </button>
        <button
          id="open-pr-btn"
          className="btn-primary"
          disabled={!testsComplete}
          onClick={onOpenPR}
        >
          Open pull request
        </button>
      </div>
    </motion.div>
  )
}

export default SandboxScreen
