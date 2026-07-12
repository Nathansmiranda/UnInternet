TARGET_FPS = 6
FRAME_DELAY = 1000 / TARGET_FPS

function enforceLowFPS () {
  const videos = document.querySelectorAll('video')

  videos.forEach(video => {
    if (video.dataset.lowFpsActive) return
    video.dataset.lowFpsActive = 'true'

    const canvas = document.createElement('canvas')
    canvas.style.position = 'absolute'
    canvas.style.top = '0'
    canvas.style.left = '0'
    canvas.style.width = '100%'
    canvas.style.height = '100%'
    canvas.style.pointerEvents = 'none'
    canvas.style.objectFit = 'contain'
    canvas.style.zIndex = '10'

    const parent = video.parentElement
    if (getComputedStyle(parent).position === 'static') {
      parent.style.position = 'relative'
    }
    parent.insertBefore(canvas, video.nextSibling)

    video.crossOrigin = 'anonymous'
    video.style.opacity = '0'
    let lastDrawTime = 0
    const ctx = canvas.getContext('2d')

    function step (timestamp) {
      if (!video.paused && !video.ended && video.readyState >= 2) {
        const timeSinceLastDraw = timestamp - lastDrawTime

        if (timeSinceLastDraw > FRAME_DELAY) {
          if (canvas.width !== video.videoWidth) {
            canvas.width = video.videoWidth
            canvas.height = video.videoHeight
          }

          try {
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height)
          } catch (e) {
            console.error('Canvas draw failed:', e)
          }
          lastDrawTime = timestamp
        }
      }
      requestAnimationFrame(step)
    }

    requestAnimationFrame(step)
  })
}

setInterval(enforceLowFPS, 1000)
