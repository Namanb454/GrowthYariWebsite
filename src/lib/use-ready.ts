import { useSyncExternalStore } from "react";

const never = () => () => {};

/**
 * False until React has taken over the page. A form sent before that is submitted by the browser itself, so nothing
 * would be saved: keep its button disabled until this is true.
 */
export const useReady = () => useSyncExternalStore(never, () => true, () => false);
