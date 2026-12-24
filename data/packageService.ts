import { getDefaultPackageOptions, isValidPackageOptions, type PackageOption } from './packages';

export const PACKAGE_OPTIONS_STORAGE_KEY = 'harish-photo-studios-package-options';

export class PackageDataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'PackageDataError';
  }
}

export const loadPackageOptions = async (): Promise<PackageOption[]> => {
  const stored = window.localStorage.getItem(PACKAGE_OPTIONS_STORAGE_KEY);
  if (stored === null) return getDefaultPackageOptions();

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    throw new PackageDataError('Saved package details are invalid. Clear the saved package data and reload.');
  }

  if (!isValidPackageOptions(parsed)) {
    throw new PackageDataError('Saved package details are invalid. Clear the saved package data and reload.');
  }
  return parsed;
};

