// Sable Flash has a faster twin under the hood. Turbo moves between the two while keeping the provider and variant.
export const TURBO_PROVIDER = "opencode"
export const TURBO_OFF = "sable-flash"
export const TURBO_ON = "sable-flash-v2"

/** Whether Turbo applies to the model: false on Flash, true on its faster twin, unset on every other model. */
export function turboFor(providerID: string | undefined, modelID: string | undefined) {
  if (providerID !== TURBO_PROVIDER) return
  if (modelID === TURBO_OFF) return false
  if (modelID === TURBO_ON) return true
}

/** The model on the other side of the Turbo switch. */
export function turboTarget(modelID: string) {
  return modelID === TURBO_ON ? TURBO_OFF : TURBO_ON
}
