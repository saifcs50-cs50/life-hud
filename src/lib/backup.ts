// Saving a file. Downloads don't work inside the Tauri or Capacitor web views, so each shell gets its own way.

/**
 * Saves the text as a file. Returns a sentence telling the user where it went.
 * Downloads don't work inside the Tauri or Capacitor web views, so each shell gets its own way.
 */
export async function saveFile(name: string, text: string): Promise<string> {
  if ('__TAURI_INTERNALS__' in window) {
    const { save } = await import('@tauri-apps/plugin-dialog')
    const { writeTextFile } = await import('@tauri-apps/plugin-fs')
    const path = await save({ defaultPath: name, filters: [{ name: 'Backup', extensions: ['json'] }] })
    if (!path) return 'Export cancelled.'
    await writeTextFile(path, text)
    return `Saved to ${path}`
  }
  const { Capacitor } = await import('@capacitor/core')
  if (Capacitor.isNativePlatform()) {
    const { Filesystem, Directory, Encoding } = await import('@capacitor/filesystem')
    const { Share } = await import('@capacitor/share')
    const file = await Filesystem.writeFile({ path: name, data: text, directory: Directory.Cache, encoding: Encoding.UTF8 })
    await Share.share({ title: name, files: [file.uri] })
    return 'Choose where to keep the file.'
  }
  // An iPhone app on the Home Screen has nowhere to put a download, so hand the file to the share sheet.
  const isIos = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const shareable = new File([text], name, { type: 'application/json' })
  if (isIos && navigator.canShare?.({ files: [shareable] })) {
    try {
      await navigator.share({ files: [shareable] })
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return 'Export cancelled.'
      throw error
    }
    return 'Choose where to keep the file.'
  }
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }))
  const link = Object.assign(document.createElement('a'), { href: url, download: name })
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 10_000)
  return `Downloaded ${name}`
}
