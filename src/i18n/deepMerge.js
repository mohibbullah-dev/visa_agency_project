/** Deep-merge plain objects; arrays replaced only when patch provides a non-empty array. */
export function deepMerge(base, patch) {
  if (patch === undefined || patch === null) return base;
  if (Array.isArray(base)) {
    if (Array.isArray(patch) && patch.length) return patch;
    return base;
  }
  if (
    typeof base === "object" &&
    base !== null &&
    typeof patch === "object" &&
    patch !== null &&
    !Array.isArray(patch)
  ) {
    const out = { ...base };
    for (const key of Object.keys(patch)) {
      out[key] = deepMerge(base[key], patch[key]);
    }
    return out;
  }
  return patch;
}
