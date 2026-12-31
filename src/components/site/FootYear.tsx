"use client";

import { useSyncExternalStore } from "react";

// Pages are built ahead of time, so the year in the HTML is the year of the last deployment.
// The browser replaces it with the current one.
const never = () => () => {};
export const FootYear = ({ built }: { built: number }) => useSyncExternalStore(never, () => new Date().getFullYear(), () => built);
