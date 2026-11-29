export function clone<T>(value: T): T {
  // structuredClone isn't available on iOS 12; app state is plain JSON data.
  return JSON.parse(JSON.stringify(value)) as T
}
