/** @jsxImportSource @opentui/solid */
import { expect, test } from "bun:test"
import { RGBA } from "@opentui/core"
import { testRender } from "@opentui/solid"
import { createSignal } from "solid-js"
import { PromptMetadataRow } from "../../src/component/prompt/metadata"
import { ConfigProvider } from "../../src/config"
import { ThemeProvider } from "../../src/context/theme"
import { emptyThemeSource } from "../fixture/fixture"
import { TestTuiContexts } from "../fixture/tui-environment"
import { createTuiResolvedConfig } from "../fixture/tui-runtime"

const highlight = RGBA.fromValues(0.4, 0.7, 1, 1)

async function mount(input: { turbo?: boolean; onTurbo?: () => void } = {}) {
  const app = await testRender(
    () => (
      <TestTuiContexts>
        <ConfigProvider config={createTuiResolvedConfig()}>
        <ThemeProvider mode="dark" source={emptyThemeSource}>
          <PromptMetadataRow
            mode="normal"
            agent="build"
            auto={false}
            model="Sable Flash"
            provider="CyberCode"
            variant="high"
            turbo={input.turbo}
            onTurbo={input.onTurbo ?? (() => {})}
            onReasoning={() => {}}
            muted={false}
            highlight={highlight}
            agentAlpha={1}
            modelAlpha={1}
            variantAlpha={1}
            turboAlpha={1}
          />
        </ThemeProvider>
        </ConfigProvider>
      </TestTuiContexts>
    ),
    { width: 100, height: 4 },
  )
  await app.renderOnce()
  return app
}

test("renders Turbo to the right of the reasoning tier", async () => {
  const app = await mount({ turbo: false })
  try {
    const line = app.captureCharFrame().split("\n")[0] ?? ""
    expect(line).toContain("high")
    expect(line.indexOf("Turbo")).toBeGreaterThan(line.indexOf("high"))
    expect(line).toContain("●───")
  } finally {
    app.renderer.destroy()
  }
})

test("shows the switch on once Turbo is enabled", async () => {
  const app = await mount({ turbo: true })
  try {
    expect(app.captureCharFrame().split("\n")[0] ?? "").toContain("───●")
  } finally {
    app.renderer.destroy()
  }
})

test("clicking Turbo toggles it", async () => {
  const [turbo, setTurbo] = createSignal(false)
  const app = await mount({ turbo: false, onTurbo: () => setTurbo((value) => !value) })
  try {
    const line = app.captureCharFrame().split("\n")[0] ?? ""
    await app.mockMouse.click(line.indexOf("Turbo"), 0)
    await app.renderOnce()
    expect(turbo()).toBe(true)
  } finally {
    app.renderer.destroy()
  }
})

test("hides Turbo on models without a twin", async () => {
  const app = await testRender(
    () => (
      <TestTuiContexts>
        <ConfigProvider config={createTuiResolvedConfig()}>
        <ThemeProvider mode="dark" source={emptyThemeSource}>
          <PromptMetadataRow
            mode="normal"
            agent="build"
            auto={false}
            model="Sable Code"
            provider="CyberCode"
            variant="high"
            onTurbo={() => {}}
            onReasoning={() => {}}
            muted={false}
            highlight={highlight}
            agentAlpha={1}
            modelAlpha={1}
            variantAlpha={1}
            turboAlpha={1}
          />
        </ThemeProvider>
        </ConfigProvider>
      </TestTuiContexts>
    ),
    { width: 100, height: 4 },
  )
  try {
    await app.renderOnce()
    expect(app.captureCharFrame().split("\n")[0] ?? "").not.toContain("Turbo")
  } finally {
    app.renderer.destroy()
  }
})
