import type { CyberCodeEvent } from "@opencode/client"
import { useClient } from "./client"

type EventMetadata = {
  directory: string | undefined
}
type CyberCodeEventMap = { [Type in CyberCodeEvent["type"]]: Extract<CyberCodeEvent, { type: Type }> }

export function useEvent() {
  const client = useClient()

  function subscribe(handler: (event: CyberCodeEvent, metadata: EventMetadata) => void) {
    return client.event.listen(({ details }) => {
      if (details.type === "server.connected") return
      handler(details, { directory: details.location?.directory })
    })
  }

  function on<T extends CyberCodeEvent["type"]>(
    type: T,
    handler: (event: CyberCodeEventMap[T], metadata: EventMetadata) => void,
  ) {
    return client.event.on(type, (event) => {
      handler(event, { directory: event.location?.directory })
    })
  }

  return {
    subscribe,
    on,
  }
}
