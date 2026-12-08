import { expect, test } from "bun:test"
import { selectTheme, selectThemeMode, supportsThemeMode, themeModes } from "@opencode/theme/tui"
import { getCyberCodeClassicTheme } from "../../../src/theme"

test("selects complete light and dark themes independently", () => {
  const light = selectTheme(getCyberCodeClassicTheme(), "light")
  const dark = selectTheme(getCyberCodeClassicTheme(), "dark")
  expect(selectTheme(getCyberCodeClassicTheme())).toEqual(light)
  expect(light.hue).toEqual(getCyberCodeClassicTheme().light.hue)
  expect(dark.text).toEqual(getCyberCodeClassicTheme().base.text)
  expect(dark.hue).toEqual(getCyberCodeClassicTheme().dark.hue)
  expect(selectThemeMode(getCyberCodeClassicTheme(), "dark")).toEqual({ theme: dark, mode: "dark" })
})

test("selects the available mode when the requested mode is missing", () => {
  const lightOnly = { base: getCyberCodeClassicTheme().base, light: getCyberCodeClassicTheme().light } as const
  const darkOnly = { base: getCyberCodeClassicTheme().base, dark: getCyberCodeClassicTheme().dark } as const

  expect(themeModes(lightOnly)).toEqual(["light"])
  expect(themeModes(darkOnly)).toEqual(["dark"])
  expect(supportsThemeMode(lightOnly, "light")).toBeTrue()
  expect(supportsThemeMode(lightOnly, "dark")).toBeFalse()
  expect(selectThemeMode(lightOnly, "dark")).toEqual({ theme: selectTheme(getCyberCodeClassicTheme(), "light"), mode: "light" })
  expect(selectThemeMode(darkOnly, "light")).toEqual({ theme: selectTheme(getCyberCodeClassicTheme(), "dark"), mode: "dark" })
})
