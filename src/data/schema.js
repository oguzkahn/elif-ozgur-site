// Site genelinde kullanılan yapılandırılmış veri (JSON-LD).
// Google ve yapay zekâ arama motorları kişi, işletme ve site bilgilerini
// buradan okur. Bilgiler iletisim.json, site-bilgileri.json ve
// egitimler-sabit.js dosyalarından otomatik alınır; elle güncellemeye gerek yoktur.

import iletisim from "./iletisim.json";
import bilgiler from "./site-bilgileri.json";
import gorseller from "./gorseller.json";
import { akademikEgitimler, meslekiEgitimler } from "./egitimler-sabit.js";
import { calismaAlanlari } from "./calismaAlanlari.js";

export const SITE = "https://www.elifozgur.com";
export const SITE_ADI = "Klinik Psikolog Elif Özgür Önal";

export const KISI_ID = `${SITE}/#elif-ozgur-onal`;
export const ISLETME_ID = `${SITE}/#isletme`;
export const WEBSITE_ID = `${SITE}/#website`;

// Hizmet verilen bölge: yüz yüze görüşmeler için Serdivan ve çevresi,
// online görüşmeler için tüm Türkiye.
export const HIZMET_BOLGESI = [
  { "@type": "City", name: "Serdivan" },
  { "@type": "City", name: "Adapazarı" },
  { "@type": "City", name: "Erenler" },
  { "@type": "City", name: "Arifiye" },
  { "@type": "AdministrativeArea", name: "Sakarya" },
  { "@type": "Country", name: "Türkiye" },
];

export const tamUrl = (yol) => new URL(yol, SITE).href;

const fotograf = tamUrl(gorseller.anaSayfaFotografi);
const sameAs = [bilgiler.instagram, bilgiler.doktorsitesi].filter(Boolean);

// Google Haritalar'daki işletme kaydının konumu ve adresi.
export const KONUM = { lat: 40.7752531, lng: 30.379804 };
export const HARITA_KAYDI = "https://maps.google.com/?cid=5742752290023437073";

export const sonGuncellemeISO = (() => {
  const [g, a, y] = (bilgiler.sonGuncelleme || "").split(".");
  return y ? `${y}-${a}-${g}` : undefined;
})();

// "Arabacıalanı, Eski Kazım Paşa Cd. No:45 D:102, 54050 Serdivan/Sakarya"
// biçimindeki adresi Google'ın beklediği parçalara ayırır.
function adresParcala(adres) {
  const postaKodu = adres.match(/\b\d{5}\b/)?.[0];
  const sokak = postaKodu ? adres.split(postaKodu)[0].replace(/[,\s]+$/, "") : adres;
  return {
    "@type": "PostalAddress",
    streetAddress: sokak,
    addressLocality: "Serdivan",
    addressRegion: "Sakarya",
    ...(postaKodu && { postalCode: postaKodu }),
    addressCountry: "TR",
  };
}

const uzmanlikAlanlari = [
  "Klinik psikoloji",
  "Psikoterapi",
  "Çocuk terapisi",
  "Ergen terapisi",
  "Yetişkin terapisi",
  "Ebeveyn danışmanlığı",
  "Psikolojik değerlendirme",
  "Bilişsel Davranışçı Terapi (BDT)",
  "EMDR",
  "Deneyimsel Oyun Terapisi",
  "Online terapi",
];

export const kisi = {
  "@type": "Person",
  "@id": KISI_ID,
  name: "Elif Özgür Önal",
  givenName: "Elif",
  familyName: "Özgür Önal",
  jobTitle: "Klinik Psikolog",
  description:
    "Sakarya Serdivan'da çocuk, ergen ve yetişkinlerle yüz yüze ve online psikoterapi görüşmeleri yürüten klinik psikolog.",
  url: tamUrl("/hakkimda/"),
  image: fotograf,
  email: iletisim.email,
  telephone: iletisim.telefon,
  worksFor: { "@id": ISLETME_ID },
  workLocation: { "@id": ISLETME_ID },
  alumniOf: akademikEgitimler.map((e) => ({
    "@type": "CollegeOrUniversity",
    name: e.kurum,
  })),
  hasCredential: akademikEgitimler.map((e) => ({
    "@type": "EducationalOccupationalCredential",
    name: e.baslik,
    credentialCategory: "degree",
    recognizedBy: { "@type": "CollegeOrUniversity", name: e.kurum },
  })),
  knowsAbout: [
    ...uzmanlikAlanlari,
    ...meslekiEgitimler.map((e) => e.ad),
  ],
  knowsLanguage: "tr",
  sameAs,
};

export const isletme = {
  "@type": ["MedicalBusiness", "ProfessionalService"],
  "@id": ISLETME_ID,
  name: SITE_ADI,
  description:
    "Sakarya Serdivan'da çocuk, ergen ve yetişkinlere yönelik yüz yüze ve online psikoterapi, ebeveyn danışmanlığı ve psikolojik değerlendirme.",
  url: `${SITE}/`,
  image: fotograf,
  logo: tamUrl("/icon-512.png"),
  telephone: iletisim.telefon,
  email: iletisim.email,
  address: adresParcala(iletisim.adres),
  hasMap: HARITA_KAYDI,
  geo: {
    "@type": "GeoCoordinates",
    latitude: KONUM.lat,
    longitude: KONUM.lng,
  },
  areaServed: HIZMET_BOLGESI,
  founder: { "@id": KISI_ID },
  employee: { "@id": KISI_ID },
  knowsAbout: uzmanlikAlanlari,
  availableService: calismaAlanlari.map((alan) => ({
    "@type": "MedicalTherapy",
    name: alan.baslik,
    description: alan.aciklama,
    ...(alan.url && { url: tamUrl(alan.url) }),
  })),
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Randevu ve bilgi",
    telephone: iletisim.telefon,
    email: iletisim.email,
    availableLanguage: "Turkish",
  },
  sameAs: [...sameAs, HARITA_KAYDI],
};

export const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE}/`,
  name: SITE_ADI,
  inLanguage: "tr-TR",
  publisher: { "@id": KISI_ID },
  about: { "@id": KISI_ID },
};

export function sayfaYolu(baslik, yol) {
  return [
    { ad: "Ana Sayfa", yol: "/" },
    ...(yol === "/" ? [] : [{ ad: baslik, yol }]),
  ];
}

export function breadcrumb(parcalar) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: parcalar.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.ad,
      item: tamUrl(p.yol),
    })),
  };
}

export function sssSemasi(sorular) {
  return {
    "@type": "FAQPage",
    mainEntity: sorular.map((s) => ({
      "@type": "Question",
      name: s.soru,
      acceptedAnswer: { "@type": "Answer", text: s.cevap },
    })),
  };
}
