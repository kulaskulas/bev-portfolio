export const scrollTo = (id) => {
  const el = document.getElementById(id)
  if (!el) return

  if (id === 'home') {
    smoothScrollTo(0)
    return
  }

  const navbarOffset = 100
  const target = el.offsetTop - navbarOffset

  smoothScrollTo(target)
}

function smoothScrollTo(targetY) {
  const startY = window.scrollY
  const distance = targetY - startY

  let startTime = null

  const duration = 1200 // 👈 SLOWNESS CONTROL (increase = slower)

  function animation(currentTime) {
    if (startTime === null) startTime = currentTime

    const timeElapsed = currentTime - startTime

    const progress = Math.min(timeElapsed / duration, 1)

    // smooth easing (slow in/out)
    const ease = easeInOutCubic(progress)

    window.scrollTo(0, startY + distance * ease)

    if (timeElapsed < duration) {
      requestAnimationFrame(animation)
    }
  }

  requestAnimationFrame(animation)
}

function easeInOutCubic(t) {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2
}