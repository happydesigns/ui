import { afterEach, describe, expect, it, vi } from 'vitest'
import { useClipboard } from '../app/composables/useClipboard'

const feedback = { title: 'Seite kopiert', error: { title: 'Kopieren fehlgeschlagen' } }

function setup(writeText?: (text: string) => Promise<void>) {
  const toast = { add: vi.fn() }
  vi.stubGlobal('useToast', () => toast)
  vi.stubGlobal('navigator', writeText ? { clipboard: { writeText } } : {})
  return { ...useClipboard(), toast }
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.useRealTimers()
})

describe('clipboard feedback', () => {
  it('reports unavailable clipboard access as a failure', async () => {
    const { copy, copied, toast } = setup()
    expect(await copy('URL', feedback)).toBe(false)
    expect(copied.value).toBe(false)
    expect(toast.add).toHaveBeenCalledExactlyOnceWith(feedback.error)
  })

  it('waits for the write and clears a previous success on failure', async () => {
    vi.useFakeTimers()
    const write = vi.fn().mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('blocked'))
    const { copy, copied, toast } = setup(write)
    const pending = copy('URL', feedback)
    expect(toast.add).not.toHaveBeenCalled()
    expect(await pending).toBe(true)
    expect(write).toHaveBeenCalledWith('URL')
    expect(copied.value).toBe(true)
    expect(await copy('other', feedback)).toBe(false)
    expect(copied.value).toBe(false)
    expect(toast.add.mock.calls).toEqual([[{ title: feedback.title }], [feedback.error]])
  })

  it('resets the success indicator without requiring a toast', async () => {
    vi.useFakeTimers()
    const { copy, copied, toast } = setup(vi.fn().mockResolvedValue(undefined))
    expect(await copy('URL')).toBe(true)
    expect(copied.value).toBe(true)
    vi.advanceTimersByTime(1500)
    expect(copied.value).toBe(false)
    expect(toast.add).not.toHaveBeenCalled()
  })

  it.each([true, false, 'throws'])('requires a positive fallback result (%s)', async (result) => {
    const field = { select: vi.fn(), remove: vi.fn(), style: {}, value: '' }
    const execCommand = vi.fn(() => {
      if (result === 'throws')
        throw new Error('unsupported')
      return result
    })
    class Button {
      focus = vi.fn()
    }
    const button = new Button()
    vi.stubGlobal('HTMLElement', Button)
    vi.stubGlobal('document', {
      activeElement: button,
      createElement: () => field,
      body: { appendChild: vi.fn() },
      execCommand,
    })
    const { copy, copied, toast } = setup(vi.fn().mockRejectedValue(new Error('blocked')))

    expect(await copy('URL', feedback)).toBe(result === true)
    expect(copied.value).toBe(result === true)
    expect(field.value).toBe('URL')
    expect(execCommand).toHaveBeenCalledWith('copy')
    expect(field.remove).toHaveBeenCalledOnce()
    expect(button.focus).toHaveBeenCalledWith({ preventScroll: true })
    expect(toast.add).toHaveBeenCalledExactlyOnceWith(result === true ? { title: feedback.title } : feedback.error)
  })
})
