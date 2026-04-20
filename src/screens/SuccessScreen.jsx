import { motion } from 'framer-motion'
import { CheckCircle2, Circle } from 'lucide-react'

const transition = { duration: 0.2, ease: 'easeOut' }

const TIMELINE = [
  {
    icon: 'check',
    text: 'Cookbook generated from natural language',
    time: '2 mins ago',
  },
  {
    icon: 'check',
    text: '4 tests passed in sandbox',
    time: '1 min ago',
  },
  {
    icon: 'check',
    text: (
      <>
        Pull request opened and assigned to{' '}
        <span
          style={{
            fontFamily: 'var(--font-family-mono)',
            fontSize: 13,
            color: 'var(--color-teal)',
          }}
        >
          @team-platform
        </span>
      </>
    ),
    time: 'just now',
  },
  {
    icon: 'pending',
    text: 'Awaiting code review',
    time: '\u2014',
  },
]

function SuccessScreen({ preset, onAnother }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={transition}
      className="flex flex-col items-center"
      style={{ paddingTop: 80, paddingBottom: 80, padding: '80px 24px' }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 640,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        {/* Success icon */}
        <div
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: 'rgba(30, 162, 89, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
          }}
        >
          <CheckCircle2 size={44} style={{ color: 'var(--color-success)' }} />
        </div>

        {/* Headline */}
        <h1
          className="font-semibold"
          style={{
            fontSize: 32,
            color: 'var(--color-navy)',
            marginBottom: 16,
            textAlign: 'center',
          }}
        >
          Pull request opened
        </h1>

        {/* PR badge */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: '#ffffff',
            border: '1px solid var(--color-card-border)',
            borderRadius: 6,
            padding: '8px 16px',
            fontFamily: 'var(--font-family-mono)',
            fontSize: 14,
            color: 'var(--color-text-dark)',
            marginBottom: 48,
          }}
        >
          <span style={{ fontWeight: 600 }}>#142</span>
          <span style={{ color: 'var(--color-text-muted)' }}>&middot;</span>
          <span>{preset.prRepo}</span>
        </div>

        <hr className="divider" style={{ width: '100%' }} />

        {/* Timeline */}
        <div style={{ width: '100%', marginTop: 8 }}>
          <p className="eyebrow">Timeline</p>

          <div style={{ position: 'relative', paddingLeft: 32, marginTop: 8 }}>
            {/* Connector line */}
            <div
              style={{
                position: 'absolute',
                left: 8,
                top: 10,
                bottom: 10,
                width: 2,
                background: 'var(--color-divider)',
              }}
            />

            {TIMELINE.map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  padding: '12px 0',
                  position: 'relative',
                }}
              >
                {/* Icon */}
                <div
                  style={{
                    position: 'absolute',
                    left: -32,
                    top: 14,
                    width: 18,
                    height: 18,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: '#ffffff',
                    zIndex: 1,
                  }}
                >
                  {item.icon === 'check' ? (
                    <CheckCircle2
                      size={16}
                      style={{ color: 'var(--color-success)' }}
                    />
                  ) : (
                    <Circle
                      size={14}
                      style={{ color: 'var(--color-divider)' }}
                    />
                  )}
                </div>

                {/* Text */}
                <span
                  style={{
                    fontSize: 14,
                    color:
                      item.icon === 'check'
                        ? 'var(--color-text-dark)'
                        : 'var(--color-text-muted)',
                    lineHeight: 1.5,
                    flex: 1,
                  }}
                >
                  {item.text}
                </span>

                {/* Timestamp */}
                <span
                  style={{
                    fontSize: 12,
                    color: 'var(--color-text-muted)',
                    marginLeft: 16,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  {item.time}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Action row */}
        <div
          style={{
            display: 'flex',
            gap: 12,
            marginTop: 48,
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <button
            id="another-cookbook-btn"
            className="btn-primary"
            onClick={onAnother}
          >
            Generate another cookbook
          </button>
          {/*
           * "View PR on GitHub" is intentionally a no-op.
           * This is a scripted demo with no real backend.
           */}
          <button
            id="view-pr-btn"
            className="btn-secondary"
            onClick={() => {}}
          >
            View PR on GitHub
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default SuccessScreen
