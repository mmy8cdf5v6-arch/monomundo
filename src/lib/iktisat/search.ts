const TURKISH_MAP: Record<string, string> = {
  ç: "c",
  ğ: "g",
  ı: "i",
  i̇: "i",
  ö: "o",
  ş: "s",
  ü: "u",
  â: "a",
  î: "i",
  û: "u",
};

/**
 * Türkçe arama için metni sadeleştirir: küçük harfe çevirir ve
 * aksanlı harfleri karşılıklarıyla değiştirir. Böylece "esneklik" araması
 * "Esneklİk" ya da "esneklık" yazımlarını da bulur.
 */
export function normalizeForSearch(value: string): string {
  return value
    .toLocaleLowerCase("tr")
    .split("")
    .map((char) => TURKISH_MAP[char] ?? char)
    .join("")
    .trim();
}

export function matchesQuery(query: string, ...fields: string[]): boolean {
  const needle = normalizeForSearch(query);
  if (!needle) return true;
  return fields.some((field) => normalizeForSearch(field).includes(needle));
}
