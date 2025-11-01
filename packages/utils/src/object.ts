export function objectKeys<O extends object>(value: O) {
  return Object.keys(value) as Array<keyof O>;
}
