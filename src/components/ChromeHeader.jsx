/**
 * Chrome header — mimics the macOS window chrome from the deck wireframes.
 * Navy bar + orange stripe below.
 */
function ChromeHeader() {
  return (
    <header>
      <div className="chrome-bar">
        <span className="chrome-bar__label">Chef Workstation</span>
      </div>
      <div className="chrome-stripe" />
    </header>
  )
}

export default ChromeHeader
