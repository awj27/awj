import { onRequestPost as __api_ask_ts_onRequestPost } from "/home/user/awj/functions/api/ask.ts"
import { onRequestPost as __api_contact_ts_onRequestPost } from "/home/user/awj/functions/api/contact.ts"
import { onRequestPost as __api_subscribe_ts_onRequestPost } from "/home/user/awj/functions/api/subscribe.ts"

export const routes = [
    {
      routePath: "/api/ask",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_ask_ts_onRequestPost],
    },
  {
      routePath: "/api/contact",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_contact_ts_onRequestPost],
    },
  {
      routePath: "/api/subscribe",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_subscribe_ts_onRequestPost],
    },
  ]