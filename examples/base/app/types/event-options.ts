export interface EventOptions {
  backLabel: string
  reportsTitle: string
}

declare module '@happydesigns/ui/types' {
  interface HAppConfigExtensions {
    layouts?: { eventArticle?: Partial<EventOptions> }
  }
}
