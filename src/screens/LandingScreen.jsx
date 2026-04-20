import { motion } from 'framer-motion'
import { FolderOpen, Plus } from 'lucide-react'

const transition = { duration: 0.2, ease: 'easeOut' }

function LandingScreen({ onNewCookbook }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={transition}
      className="flex flex-col items-center"
      style={{ paddingTop: 80 }}
    >
      {/* Eyebrow */}
      <p className="eyebrow">Opsmith CookCraft</p>

      {/* Headline */}
      <h1
        className="font-semibold text-center"
        style={{ fontSize: 40, color: 'var(--color-navy)', marginBottom: 12 }}
      >
        Welcome to CookCraft
      </h1>

      {/* Subhead */}
      <p
        className="text-center"
        style={{
          fontSize: 18,
          color: 'var(--color-text-muted)',
          maxWidth: 560,
          lineHeight: 1.6,
          marginBottom: 48,
        }}
      >
        Describe what you want to build. We'll generate the Chef cookbook —
        validated, documented, and ready to merge.
      </p>

      {/* Empty-state card */}
      <div
        style={{
          width: 400,
          maxWidth: '90vw',
          background: 'var(--color-card-bg)',
          border: '1px dashed var(--color-card-border)',
          borderRadius: 8,
          padding: 32,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 10,
          marginBottom: 32,
        }}
      >
        <FolderOpen
          size={28}
          style={{ color: 'var(--color-text-muted)', opacity: 0.5 }}
        />
        <p
          style={{
            fontSize: 14,
            color: 'var(--color-text-muted)',
            textAlign: 'center',
          }}
        >
          No cookbooks yet. Your generated cookbooks will appear here.
        </p>
      </div>

      {/* CTA */}
      <button
        id="new-cookbook-btn"
        className="btn-primary"
        onClick={onNewCookbook}
        style={{ height: 40, fontSize: 15, padding: '0 28px' }}
      >
        <Plus size={16} />
        New Cookbook
      </button>
    </motion.div>
  )
}

export default LandingScreen
