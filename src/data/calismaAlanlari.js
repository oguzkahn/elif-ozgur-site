// Çalışma alanlarını src/data/calisma-alanlari/*.json dosyalarından okur.
// Dosya adı sayfa adresi olur: oyun-terapisi.json -> /calisma-alanlari/oyun-terapisi/
const dosyalar = import.meta.glob("./calisma-alanlari/*.json", {
  eager: true,
  import: "default",
});

export const calismaAlanlari = Object.entries(dosyalar)
  .map(([yol, alan]) => ({
    ...alan,
    slug: yol.split("/").pop().replace(/\.json$/, ""),
  }))
  .filter((alan) => alan && alan.baslik && alan.yayinda !== false)
  .sort((a, b) => Number(a.sira ?? 999) - Number(b.sira ?? 999))
  .map((alan, i) => ({
    ...alan,
    no: String(i + 1).padStart(2, "0"),
    // Ayrıntılı içerik girilmişse kendi sayfası oluşturulur.
    url: alan.icerik ? `/calisma-alanlari/${alan.slug}/` : null,
  }));

// "## Başlık" satırları ara başlık, boş satırla ayrılan bloklar paragraf olur.
export function icerikBloklari(metin = "") {
  return metin
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((b) =>
      b.startsWith("## ")
        ? { tur: "baslik", metin: b.slice(3).trim() }
        : { tur: "paragraf", metin: b }
    );
}
