import { expect, test } from "bun:test"
import { turboFor, turboTarget } from "../../src/util/turbo"

test("offers Turbo only on the Sable Flash twins", () => {
  expect(turboFor("opencode", "sable-flash")).toBe(false)
  expect(turboFor("opencode", "sable-flash-v2")).toBe(true)
  expect(turboFor("opencode", "sable-code")).toBeUndefined()
  expect(turboFor("opencode", "sable-ultra")).toBeUndefined()
  expect(turboFor("other", "sable-flash")).toBeUndefined()
  expect(turboFor(undefined, undefined)).toBeUndefined()
})

test("switches between the twins", () => {
  expect(turboTarget("sable-flash")).toBe("sable-flash-v2")
  expect(turboTarget("sable-flash-v2")).toBe("sable-flash")
})
