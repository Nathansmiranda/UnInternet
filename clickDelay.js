clickDelay = 1000

document.addEventListener(
  'click',
  function (event) {
    if (event.isTrusted === false || event.detail === 0) return

    event.preventDefault()
    event.stopPropagation()
    event.stopImmediatePropagation()

    const originalCursor = document.body.style.cursor
    document.body.style.cursor = 'wait'

    const target = event.target

    setTimeout(() => {
      document.body.style.cursor = originalCursor

      const delayedClick = new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
        view: window,
        detail: 0
      })

      target.dispatchEvent(delayedClick)
    }, clickDelay)
  },
  true
)
