// "Share, then Add to Home Screen", shown only to iPhone and iPad visitors who haven't installed the app.
// Plain DOM, so it works in any project. Call installGuide('My App', 'my-app') once after the page loads.

export function shouldShowGuide(nav: Navigator = navigator, win: Window = window): boolean {
  const isIos = /iPhone|iPad|iPod/.test(nav.userAgent) || (nav.platform === 'MacIntel' && nav.maxTouchPoints > 1)
  const isInstalled =
    (nav as Navigator & { standalone?: boolean }).standalone === true || win.matchMedia('(display-mode: standalone)').matches
  // The Capacitor and Tauri shells are already apps.
  const isShell = 'Capacitor' in win || '__TAURI_INTERNALS__' in win
  return isIos && !isInstalled && !isShell
}

const SHARE_ICON =
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="Share"><path d="M12 3v12M8 7l4-4 4 4M6 11H5v10h14V11h-1"/></svg>'

export function installGuide(displayName: string, appName: string): void {
  const key = `${appName}:install-guide-closed`
  if (!shouldShowGuide() || localStorage.getItem(key)) return

  const box = document.createElement('aside')
  box.className = 'ios-guide'
  box.setAttribute('aria-label', 'Install this app')

  const text = document.createElement('p')
  // Newer Safari hides Share behind a "..." button, so the wording covers both.
  text.innerHTML = `Install <b></b>: tap ${SHARE_ICON} <b>Share</b> (it may be under <b>···</b>), then <b>Add to Home Screen</b>.`
  text.querySelector('b')!.textContent = displayName

  const close = document.createElement('button')
  close.type = 'button'
  close.textContent = 'Close'
  close.addEventListener('click', () => {
    localStorage.setItem(key, '1')
    box.remove()
  })

  box.append(text, close)
  document.body.append(box)
}
