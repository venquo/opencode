import { expect, test } from "bun:test"
import { isCyberCodeEvent, CyberCodeEvent, type CyberCodeEventEncoded } from "../src/groups/event.js"

type JsonShape<Value> = Value extends string | number | boolean | null
  ? Value
  : Value extends undefined
    ? never
    : Value extends ReadonlyArray<infer Item>
      ? ReadonlyArray<JsonShape<Item>>
      : Value extends object
        ? {
            readonly [Key in keyof Value as undefined extends Value[Key] ? never : Key]: JsonShape<Value[Key]>
          } & {
            readonly [Key in keyof Value as undefined extends Value[Key] ? Key : never]?: JsonShape<
              Exclude<Value[Key], undefined>
            >
          }
        : Value

// JSON.stringify omits undefined object properties, so normalize them before
// requiring every runtime event shape to fit its encoded wire contract.
const wireReady: [JsonShape<CyberCodeEvent>] extends [JsonShape<CyberCodeEventEncoded>] ? true : false = true

test("classifies public events by type", () => {
  expect(isCyberCodeEvent({ type: "server.connected" })).toBe(true)
  expect(isCyberCodeEvent({ type: "mcp.status.changed" })).toBe(true)
  expect(isCyberCodeEvent({ type: "mcp.resources.changed" })).toBe(true)
  expect(isCyberCodeEvent({ type: "mcp.tools.changed" })).toBe(false)
  expect(isCyberCodeEvent({ type: "acme.updated" })).toBe(false)
})

test("keeps public event runtime values within the encoded contract", () => {
  expect(wireReady).toBe(true)
})
