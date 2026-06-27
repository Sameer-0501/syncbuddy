import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    base: "/syncbuddy/",
    server: { entry: "server" },
  },
});
