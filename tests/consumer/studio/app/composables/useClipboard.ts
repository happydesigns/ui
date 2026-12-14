export function useClipboard() {
  return { copy: async (value: string) => value }
}
