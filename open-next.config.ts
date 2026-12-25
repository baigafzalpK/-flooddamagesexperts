import { defineCloudflareConfig } from "@opennextjs/cloudflare";

console.log("==========================================");
console.log("FLOOD DAMAGES EXPERTS: OPEN-NEXT CONFIG LOADED (SSG MODE)");
console.log("==========================================");

export default {
  ...defineCloudflareConfig({
    incrementalCache: "dummy",
    tagCache: "dummy",
    queue: "dummy",
    enableCacheInterception: false,
  }),
  default: {
    override: {
      wrapper: "cloudflare-node",
      converter: "edge",
      proxyExternalRequest: "fetch",
      incrementalCache: "dummy",
      tagCache: "dummy",
      queue: "dummy",
      cdnInvalidation: "dummy",
    },
    routePreloadingBehavior: "none",
  },
  dangerous: {
    disableIncrementalCache: true,
    disableTagCache: true,
    enableCacheInterception: false,
  },
  buildCommand: "npm run build:next",
};
