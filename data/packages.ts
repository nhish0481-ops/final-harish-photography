import { BUSINESS_INFO } from './media';

export interface PackageOption {
  id: string;
  name: string;
  oneDayAmount: number;
  twoDayAmount: number;
  features: string[];
}

export const DEFAULT_PACKAGE_OPTIONS: PackageOption[] = [
  {
    id: 'unlimited-soft-copies',
    name: 'Unlimited Photo Soft Copies',
    oneDayAmount: 2000,
    twoDayAmount: 2500,
    features: [
      'Unlimited photo soft copies',
      `Delivery by email (${BUSINESS_INFO.email}) and WhatsApp`,
    ],
  },
  {
    id: 'soft-copies-pendrive',
    name: 'Unlimited Photo Soft Copies with Pendrive',
    oneDayAmount: 2500,
    twoDayAmount: 3000,
    features: ['Unlimited photo soft copies', 'Photos provided on a pendrive'],
  },
  {
    id: 'photo-video',
    name: 'Photo and Video',
    oneDayAmount: 5500,
    twoDayAmount: 7000,
    features: [
      'Photo and video coverage',
      'Photo soft copies',
      'Edited video',
      'Pendrive sent by courier (courier included)',
    ],
  },
  {
    id: 'photo-video-100-album',
    name: 'Photo and Video with 100-Photo Album',
    oneDayAmount: 8000,
    twoDayAmount: 10000,
    features: [
      'Photo and video coverage',
      'Printed album with 100 selected photos',
      'Video editing',
      'Pendrive sent by courier (courier included)',
    ],
  },
  {
    id: 'photo-video-150-album',
    name: 'Photo and Video with 150-Photo Album',
    oneDayAmount: 9500,
    twoDayAmount: 11500,
    features: [
      'Photo and video coverage',
      'Printed album with 150 selected photos',
      'Video editing',
      '3–5 minute highlight video',
      '32GB pendrive sent by courier (courier included)',
    ],
  },
];

export const getDefaultPackageOptions = (): PackageOption[] =>
  DEFAULT_PACKAGE_OPTIONS.map((option) => ({
    ...option,
    features: [...option.features],
  }));

export const isValidPackageOptions = (value: unknown): value is PackageOption[] => {
  if (!Array.isArray(value) || value.length !== DEFAULT_PACKAGE_OPTIONS.length) return false;

  const validIds = new Set(DEFAULT_PACKAGE_OPTIONS.map((option) => option.id));
  const seenIds = new Set<string>();

  return value.every((item: unknown) => {
    if (typeof item !== 'object' || item === null || Array.isArray(item)) return false;

    const option = item as Record<string, unknown>;
    if (
      typeof option.id !== 'string' ||
      !validIds.has(option.id) ||
      seenIds.has(option.id) ||
      typeof option.name !== 'string' ||
      option.name.trim().length === 0 ||
      option.name.length > 120 ||
      !Number.isSafeInteger(option.oneDayAmount) ||
      (option.oneDayAmount as number) < 0 ||
      (option.oneDayAmount as number) > 100_000_000 ||
      !Number.isSafeInteger(option.twoDayAmount) ||
      (option.twoDayAmount as number) < 0 ||
      (option.twoDayAmount as number) > 100_000_000 ||
      !Array.isArray(option.features) ||
      option.features.length === 0 ||
      option.features.length > 20 ||
      !option.features.every(
        (feature: unknown) =>
          typeof feature === 'string' && feature.trim().length > 0 && feature.length <= 500
      )
    ) {
      return false;
    }

    seenIds.add(option.id);
    return true;
  });
};

export const formatPackageAmount = (amount: number): string =>
  `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(amount)}`;
