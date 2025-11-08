import { writable } from 'svelte/store';
import { readable } from 'svelte/store';
import { derived } from 'svelte/store';

export const storeCount = writable(0);
export const doubleStoreCount = derived(storeCount, $storeCount => $storeCount * 2);

export const time = readable(new Date(), set => {
  const interval = setInterval(() => set(new Date()), 1000);
  return () => clearInterval(interval);
});
