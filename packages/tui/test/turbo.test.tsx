import { expect, test } from "bun:test"
import { agent, model, renderLocal } from "./fixture/local"

const sable = (id: string, variants: string[] = []) => ({ ...model(id, variants), providerID: "opencode" })

test("turbo switches between the Sable Flash twins and keeps the variant", async () => {
  await using setup = await renderLocal({
    models: [sable("sable-flash", ["low", "high", "max"]), sable("sable-flash-v2", ["low", "high", "max"]), sable("sable-code")],
    agents: [agent("build", { providerID: "opencode", id: "sable-flash", variant: "high" })],
  })
  expect(setup.local.model.turbo.enabled()).toBe(false)
  expect(setup.local.model.variant.current()).toBe("high")

  setup.local.model.turbo.toggle()
  expect(setup.local.model.current()?.modelID).toBe("sable-flash-v2")
  expect(setup.local.model.turbo.enabled()).toBe(true)
  expect(setup.local.model.variant.current()).toBe("high")

  setup.local.model.turbo.toggle()
  expect(setup.local.model.current()?.modelID).toBe("sable-flash")
  expect(setup.local.model.turbo.enabled()).toBe(false)
})

test("turbo only applies to the Sable Flash twins", async () => {
  await using setup = await renderLocal({
    models: [sable("sable-flash", ["low", "high", "max"]), sable("sable-code")],
    agents: [agent("build", { providerID: "opencode", id: "sable-code" })],
  })
  expect(setup.local.model.turbo.enabled()).toBeUndefined()
  setup.local.model.turbo.toggle()
  expect(setup.local.model.current()?.modelID).toBe("sable-code")
})
