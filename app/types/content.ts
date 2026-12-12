import type { ButtonProps } from '@nuxt/ui'

// The Content entry augments these maps with the consuming app's generated collections.
export interface HCollections {}
export interface HPageCollections {}

/** Preserves autocomplete for generated names while allowing runtime-defined collections. */
type ExtensibleName<T extends string> = T | (string & Record<never, never>)

/** Any generated collection name, with an escape hatch for runtime configuration. */
export type CollectionName = ExtensibleName<Extract<keyof HCollections, string>>

/** Any generated page collection name, with an escape hatch for runtime configuration. */
export type PageCollectionName = ExtensibleName<Extract<keyof HPageCollections, string>>

/** Serializable link data passed directly to Nuxt UI's Button component. */
export type ContentLink = ButtonProps
