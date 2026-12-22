import { useSyncExternalStore } from "react";

const BUILD_DATE = new Date(process.env.NEXT_PUBLIC_BUILD_TIME ?? Date.now());

let clientDate: Date | undefined;

const subscribe = (): (() => void) => () => undefined;
const getClientSnapshot = (): Date => (clientDate ??= new Date());
const getServerSnapshot = (): Date => BUILD_DATE;

/**
 * Build time while rendering on the server and during hydration (so markup matches),
 * then the real current date once running in the browser.
 */
export function useCurrentDate(): Date {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}
