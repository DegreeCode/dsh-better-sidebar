/** Native host labels must refresh when a lazy dictionary arrives, including HMR. */
import { afterEach, describe, expect, it, vi } from 'vitest'
import { loadChunk } from '../../src/client/shell/chunk-loader.ts'
import { attachLocale, attachLocaleDicts, t } from '../../src/client/locales/index.ts'
import { registerNativeLocaleDictionaries } from '../../src/client/native-locale.ts'

vi.mock('../../src/client/shell/chunk-loader.ts', () => ({ loadChunk: vi.fn() }))

class HostLocale {
  active = 'ko'
  listeners = new Set<() => void>()
  dictionaries = new Map<string, Record<string, string>>()
  getSnapshot() { return { active: this.active } }
  subscribe(listener: () => void) {
    this.listeners.add(listener)
    return () => { this.listeners.delete(listener) }
  }
  publish() { for (const listener of this.listeners) listener() }
  register(namespace: string, id: string, dict: Record<string, string>) {
    const key = `${namespace}:${id}`
    this.dictionaries.set(key, dict)
    this.publish()
    return () => { this.dictionaries.delete(key); this.publish() }
  }
}

const disposers: Array<() => void> = []
afterEach(() => {
  for (const off of disposers.splice(0).reverse()) off()
  attachLocale(undefined)
  attachLocaleDicts({})
  vi.resetAllMocks()
})

describe('native third-language dictionaries', () => {
  it('refreshes host-owned labels after a lazy load without switching languages', async () => {
    const locale = new HostLocale()
    attachLocale(locale)
    let resolve!: (value: { localeDicts: Record<string, Record<string, string>> }) => void
    vi.mocked(loadChunk).mockReturnValue(new Promise(done => { resolve = done }))
    let nativeTitle = t('files')
    disposers.push(locale.subscribe(() => { nativeTitle = t('files') }))
    disposers.push(registerNativeLocaleDictionaries(locale))
    expect(nativeTitle).toBe('Files')
    resolve({ localeDicts: { ko: { files: '파일' } } })
    await vi.waitFor(() => expect(nativeTitle).toBe('파일'))
    expect(locale.active).toBe('ko')
    expect(locale.dictionaries.get('betterSidebar:ko')?.files).toBe('파일')
    expect(loadChunk).toHaveBeenCalledTimes(1)
  })

  it('does not download dictionaries for zh/en and starts once a third language is selected', async () => {
    const locale = new HostLocale()
    locale.active = 'en'
    vi.mocked(loadChunk).mockResolvedValue({ localeDicts: { ko: { files: '파일' } } })
    disposers.push(registerNativeLocaleDictionaries(locale))
    locale.active = 'zh'
    locale.publish()
    expect(loadChunk).not.toHaveBeenCalled()
    locale.active = 'ko'
    locale.publish()
    await vi.waitFor(() => expect(locale.dictionaries.size).toBe(1))
    locale.publish()
    expect(loadChunk).toHaveBeenCalledTimes(1)
  })

  it('rolls back partial registration and retries on a later language change', async () => {
    const locale = new HostLocale()
    locale.active = 'ko-KR'
    attachLocale(locale)
    const register = locale.register.bind(locale)
    vi.spyOn(locale, 'register').mockImplementationOnce(register).mockImplementationOnce(() => {
      throw new Error('duplicate registration')
    })
    vi.mocked(loadChunk).mockResolvedValue({ localeDicts: { ko: { files: '파일' }, ja: { files: 'ファイル' } } })
    disposers.push(registerNativeLocaleDictionaries(locale))
    await vi.waitFor(() => expect(locale.register).toHaveBeenCalledTimes(2))
    expect(locale.dictionaries.size).toBe(0)
    expect(t('files')).toBe('Files')
    locale.active = 'ko'
    locale.publish()
    await vi.waitFor(() => expect(locale.dictionaries.size).toBe(2))
    expect(t('files')).toBe('파일')
    expect(loadChunk).toHaveBeenCalledTimes(2)
  })

  it('ignores a dictionary response after disposal', async () => {
    const locale = new HostLocale()
    let resolve!: (value: { localeDicts: Record<string, Record<string, string>> }) => void
    vi.mocked(loadChunk).mockReturnValue(new Promise(done => { resolve = done }))
    const off = registerNativeLocaleDictionaries(locale)
    off()
    resolve({ localeDicts: { ko: { files: '파일' } } })
    await Promise.resolve()
    expect(locale.dictionaries.size).toBe(0)
    expect(locale.listeners.size).toBe(0)
  })

  it('releases dictionary registrations and refreshes native labels again after reactivation', async () => {
    const locale = new HostLocale()
    attachLocale(locale)
    vi.mocked(loadChunk).mockResolvedValue({ localeDicts: { ko: { files: '파일' } } })
    let nativeTitle = ''
    disposers.push(locale.subscribe(() => { nativeTitle = t('files') }))
    const first = registerNativeLocaleDictionaries(locale)
    await vi.waitFor(() => expect(nativeTitle).toBe('파일'))
    first()
    expect(locale.dictionaries.size).toBe(0)
    disposers.push(registerNativeLocaleDictionaries(locale))
    await vi.waitFor(() => expect(nativeTitle).toBe('파일'))
  })
})
