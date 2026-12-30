import type { ToastProps } from '#ui/types'
import { usePermission, useTimeoutFn } from '@vueuse/core'
import { shallowReadonly, shallowRef } from 'vue'

type ClipboardToast = Partial<ToastProps> & { id?: string | number }

export type ClipboardCopyOptions = ClipboardToast & {
  error?: ClipboardToast
}

// VueUse's copy() resolves even when the legacy command returns false.
function copySelection(source: string) {
  const previous = document.activeElement
  const field = document.createElement('textarea')
  field.value = source
  field.readOnly = true
  field.style.cssText = 'position:fixed;opacity:0;pointer-events:none'
  document.body.appendChild(field)
  try {
    field.select()
    return document.execCommand('copy') === true
  }
  finally {
    field.remove()
    if (previous instanceof HTMLElement)
      previous.focus({ preventScroll: true })
  }
}

export function useClipboard() {
  const permission = usePermission('clipboard-write')
  const copied = shallowRef(false)
  const reset = useTimeoutFn(() => {
    copied.value = false
  }, 1500, { immediate: false })
  const toast = useToast()

  function upsertToast(options: ClipboardToast) {
    const { id, ...toastOptions } = options

    if (id !== undefined && toast.toasts.value.some(toastItem => toastItem.id === id)) {
      toast.update(id, toastOptions)
      return
    }

    toast.add(id === undefined ? toastOptions : { ...toastOptions, id })
  }

  async function write(source: string) {
    if (typeof navigator === 'undefined' || !navigator.clipboard || permission.value === 'denied')
      return false

    try {
      await navigator.clipboard.writeText(source)
      return true
    }
    catch {
      return copySelection(source)
    }
  }

  const copy = async (source: string, options?: ClipboardCopyOptions): Promise<boolean> => {
    const { error, ...success } = options ?? {}
    const written = await write(source).catch(() => false)
    copied.value = written
    if (written)
      reset.start()

    const feedback = written ? success : error
    if (feedback && Object.keys(feedback).length > 0)
      upsertToast(feedback)

    return written
  }

  return {
    copy,
    copied: shallowReadonly(copied),
  }
}
