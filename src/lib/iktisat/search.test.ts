import { describe, expect, it } from "vitest";
import { matchesQuery, normalizeForSearch } from "./search";

describe("arama normalleştirme", () => {
  it("Türkçe harfleri sadeleştirir", () => {
    expect(normalizeForSearch("Fırsat Maliyeti")).toBe("firsat maliyeti");
    expect(normalizeForSearch("İŞSİZLİK")).toBe("issizlik");
    expect(normalizeForSearch("Çarpan")).toBe("carpan");
  });

  it("aksansız yazımla eşleşir", () => {
    expect(matchesQuery("issizlik", "İşsizlik türleri")).toBe(true);
    expect(matchesQuery("ESNEK", "Fiyat esnekliği")).toBe(true);
  });

  it("birden fazla alanda arar", () => {
    expect(
      matchesQuery("tekel", "Piyasa yapıları", "Tek satıcı ve tekel gücü"),
    ).toBe(true);
  });

  it("boş sorgu her şeyi geçirir, alakasız sorgu geçirmez", () => {
    expect(matchesQuery("   ", "herhangi bir metin")).toBe(true);
    expect(matchesQuery("enflasyon", "Kıtlık ve fırsat maliyeti")).toBe(false);
  });
});
