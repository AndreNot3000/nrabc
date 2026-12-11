export interface GivingCategoryMeta {
  id: string;
  label: string;
  scripture: string;
  description: string;
  badge: string;
}

export const GIVING_CATEGORIES: GivingCategoryMeta[] = [
  {
    id: "TITHE",
    label: "Tithe (10%)",
    scripture: "Malachi 3:10",
    description: "Honoring God with the firstfruits of all our increase and covenant obedience.",
    badge: "Covenant Foundation",
  },
  {
    id: "GENERAL_OFFERING",
    label: "General Offering",
    scripture: "2 Corinthians 9:7",
    description: "Supporting ongoing worship gatherings, sanctuary upkeep, and kingdom operational ministry.",
    badge: "Sanctuary Life",
  },
  {
    id: "BUILDING_PROJECT",
    label: "Building & Facility Expansion",
    scripture: "Haggai 1:8",
    description: "Investing into permanent sanctuaries, youth auditoriums, and community infrastructure.",
    badge: "Generational Legacy",
  },
  {
    id: "MISSIONS",
    label: "Missions & Evangelism",
    scripture: "Mark 16:15",
    description: "Fueling church planting, rural mission outreaches, bibles distribution, and crusades.",
    badge: "Global Impact",
  },
  {
    id: "THANKSGIVING",
    label: "Thanksgiving Offering",
    scripture: "Psalm 100:4",
    description: "A joyful seed celebrating God's faithfulness, answered prayers, and supernatural breakthroughs.",
    badge: "Gratitude & Joy",
  },
  {
    id: "FIRSTFRUITS",
    label: "Firstfruits Offering",
    scripture: "Proverbs 3:9-10",
    description: "Dedication of the beginning of the year or new career increase to sanctify the harvest.",
    badge: "Divine Order",
  },
  {
    id: "WELFARE_BENEVOLENCE",
    label: "Welfare & Benevolence",
    scripture: "Proverbs 19:17",
    description: "Direct assistance for widows, orphans, medical emergencies, and distressed families.",
    badge: "Mercy & Care",
  },
  {
    id: "SPECIAL_SEED",
    label: "Sacrificial Covenant Seed",
    scripture: "Genesis 8:22",
    description: "A faith-targeted seed sown in expectation of a specific divine milestone or deliverance.",
    badge: "Prophetic Faith",
  },
];

export interface CurrencyConfig {
  code: string;
  symbol: string;
  name: string;
  presets: number[];
  minAmount: number;
}

export const SUPPORTED_CURRENCIES: Record<string, CurrencyConfig> = {
  NGN: {
    code: "NGN",
    symbol: "₦",
    name: "Nigerian Naira",
    presets: [2500, 5000, 10000, 25000, 50000, 100000, 250000],
    minAmount: 500,
  },
  USD: {
    code: "USD",
    symbol: "$",
    name: "US Dollar",
    presets: [25, 50, 100, 250, 500, 1000],
    minAmount: 5,
  },
  GBP: {
    code: "GBP",
    symbol: "£",
    name: "British Pound",
    presets: [20, 50, 100, 200, 500],
    minAmount: 5,
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    name: "Euro",
    presets: [20, 50, 100, 250, 500],
    minAmount: 5,
  },
};

export interface BankAccountInfo {
  purpose: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
  currency: string;
  sortCode?: string;
  swiftCode?: string;
}

export const CHURCH_BANK_ACCOUNTS: BankAccountInfo[] = [
  {
    purpose: "Tithes & General Worship Offerings",
    bankName: "Zenith Bank PLC",
    accountNumber: "1012345678",
    accountName: "New Revelation Assembly - Tithes",
    currency: "NGN (₦)",
  },
  {
    purpose: "Building & Facility Project Fund",
    bankName: "Guaranty Trust Bank (GTBank)",
    accountNumber: "0123456789",
    accountName: "New Revelation Assembly - Building",
    currency: "NGN (₦)",
  },
  {
    purpose: "Missions & Benevolence Welfare",
    bankName: "Access Bank PLC",
    accountNumber: "0098765432",
    accountName: "New Revelation Assembly - Missions",
    currency: "NGN (₦)",
  },
  {
    purpose: "International Wire Transfers (USD Domiciliary)",
    bankName: "Zenith Bank PLC",
    accountNumber: "5070001234",
    accountName: "New Revelation Assembly International",
    currency: "USD ($)",
    swiftCode: "ZEIBNGLA",
  },
];
