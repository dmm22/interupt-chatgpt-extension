const inputNotEmpty = () => {
  const input = document.querySelector("#prompt-textarea")
  const inputValue = input?.innerText
  return !!(inputValue && inputValue.trim().length > 0)
}

document.addEventListener("keydown", e => {
  if (e.key !== "Enter" || e.shiftKey || e.ctrlKey) {
    return
  }

  if (!inputNotEmpty()) {
    return
  }

  // interrupt when we press enter
  const stopButton = document.querySelector('[aria-label="Stop streaming"]')
  stopButton?.click()

  if (!inputNotEmpty()) {
    return
  }

  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      if (!inputNotEmpty()) return

      const textarea = document.querySelector("#prompt-textarea")
      if (!textarea) return

      const event = new KeyboardEvent("keydown", {
        key: "Enter",
        code: "Enter",
        keyCode: 13,
        bubbles: true,
      })
      textarea.dispatchEvent(event)
    }, i * 250) // retry every 250ms up to ~3s
  }
})
