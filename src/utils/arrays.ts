export function toggleArrayValue(values: string[], value: string): string[] {
  if (values.includes(value)) {
    return values.filter((item) => item !== value);
  }

  return [...values, value];
}

export function joinNames(ids: string[], lookup: Map<string, string>): string {
  const names = ids.map((id) => lookup.get(id)).filter(Boolean);
  return names.length > 0 ? names.join(', ') : 'None assigned';
}
