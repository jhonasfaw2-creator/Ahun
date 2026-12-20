export interface CountryOption {
  code: string;
  name: string;
}

/** Launch market first, then the 20 largest countries by population. */
export const COUNTRIES: CountryOption[] = [
  { code: "ET", name: "Ethiopia" },
  { code: "IN", name: "India" },
  { code: "CN", name: "China" },
  { code: "US", name: "United States" },
  { code: "ID", name: "Indonesia" },
  { code: "PK", name: "Pakistan" },
  { code: "NG", name: "Nigeria" },
  { code: "BR", name: "Brazil" },
  { code: "BD", name: "Bangladesh" },
  { code: "RU", name: "Russia" },
  { code: "MX", name: "Mexico" },
  { code: "JP", name: "Japan" },
  { code: "PH", name: "Philippines" },
  { code: "EG", name: "Egypt" },
  { code: "CD", name: "DR Congo" },
  { code: "VN", name: "Vietnam" },
  { code: "IR", name: "Iran" },
  { code: "TR", name: "Türkiye" },
  { code: "DE", name: "Germany" },
  { code: "TH", name: "Thailand" },
];

export interface LanguageOption {
  code: string;
  name: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", name: "English" },
  { code: "am", name: "አማርኛ" },
];

export function countryNameOf(code: string): string | undefined {
  return COUNTRIES.find((c) => c.code === code)?.name;
}
