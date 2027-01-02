import { createServerFn } from "@tanstack/react-start";
import type { ArrestFeed } from "./arrests";

export const getRecentArrests = createServerFn({ method: "GET" }).handler(
  async (): Promise<ArrestFeed> => {
    const { loadRecentArrests } = await import("./arrests.server");
    return loadRecentArrests();
  },
);
