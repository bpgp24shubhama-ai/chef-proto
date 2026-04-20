import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import ChromeHeader from './components/ChromeHeader'
import LandingScreen from './screens/LandingScreen'
import IntentScreen from './screens/IntentScreen'
import CodeScreen from './screens/CodeScreen'
import SandboxScreen from './screens/SandboxScreen'
import SuccessScreen from './screens/SuccessScreen'
import PRESETS from './presets'

function App() {
  const [screen, setScreen] = useState('landing')
  // 'landing' | 'intent' | 'code' | 'sandbox' | 'success'

  const [promptText, setPromptText] = useState('')
  const [selectedPreset, setSelectedPreset] = useState(null)
  // null | 0 | 1 | 2

  const [testsComplete, setTestsComplete] = useState(false)

  /** Derive the active preset object (defaults to preset 0 when user typed custom text). */
  const activePreset = PRESETS[selectedPreset ?? 0]

  /** Navigate to a screen, resetting test state when appropriate. */
  const goTo = (target) => {
    if (target === 'sandbox') {
      setTestsComplete(false)
    }
    setScreen(target)
  }

  /** Full reset for "Generate another cookbook". */
  const resetAll = () => {
    setPromptText('')
    setSelectedPreset(null)
    setTestsComplete(false)
    setScreen('intent')
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ChromeHeader />

      <main aria-live="polite" className="flex-1 relative">
        <AnimatePresence mode="wait">
          {screen === 'landing' && (
            <LandingScreen key="landing" onNewCookbook={() => goTo('intent')} />
          )}

          {screen === 'intent' && (
            <IntentScreen
              key="intent"
              promptText={promptText}
              setPromptText={setPromptText}
              selectedPreset={selectedPreset}
              setSelectedPreset={setSelectedPreset}
              onGenerate={() => goTo('code')}
            />
          )}

          {screen === 'code' && (
            <CodeScreen
              key="code"
              preset={activePreset}
              onBack={() => goTo('intent')}
              onValidate={() => goTo('sandbox')}
            />
          )}

          {screen === 'sandbox' && (
            <SandboxScreen
              key="sandbox"
              preset={activePreset}
              testsComplete={testsComplete}
              setTestsComplete={setTestsComplete}
              onBack={() => goTo('code')}
              onOpenPR={() => goTo('success')}
            />
          )}

          {screen === 'success' && (
            <SuccessScreen
              key="success"
              preset={activePreset}
              onAnother={resetAll}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}

export default App
