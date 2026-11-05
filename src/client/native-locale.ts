/**
 * Load third-language copy when DSH selects it, and publish it through the
 * host registry too. Native guide/settings labels render outside Sidebar's
 * React root: notifying only subscribeNativeDicts leaves those labels on the
 * English fallback after an in-page plugin reload.
 */
import { loadChunk } from './chunk-loader.ts'
import { attachNativeDicts, LOCALE_NS, wantsNativeDict } from './locales.ts'

interface NativeLocale {
  getSnapshot(): { active: string }
  subscribe(listener: () => void): () => void
  register(namespace: string, locale: string, dict: Record<string, string>): () => void
}

/** The chunk loader must be initialized before installing this subscription. */
export function registerNativeLocaleDictionaries(locale: NativeLocale): () => void {
  let disposed = false
  let requested = false
  const registrations: Array<() => void> = []
  const sync = (): void => {
    if (disposed || requested || !wantsNativeDict(locale.getSnapshot().active)) return
    requested = true
    void loadChunk('locale')
      .then(mod => {
        if (disposed) return
        const dicts = mod.localeDicts as Record<string, Record<string, string>>
        // Attach first: host registration publishes a locale revision, and
        // native title callbacks must already resolve to the new dictionary.
        attachNativeDicts(dicts)
        for (const [id, dict] of Object.entries(dicts)) {
          registrations.push(locale.register(LOCALE_NS, id, dict))
        }
      })
      .catch(() => {
        for (const off of registrations.splice(0).reverse()) off()
        if (!disposed) {
          attachNativeDicts(undefined)
          requested = false // A later language switch retries; no idle polling.
        }
      })
  }
  const unsubscribe = locale.subscribe(sync)
  sync()
  return () => {
    if (disposed) return
    disposed = true
    unsubscribe()
    for (const off of registrations.splice(0).reverse()) off()
    attachNativeDicts(undefined)
  }
}
