import React, { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/media';
import {
  formatPackageAmount,
  getDefaultPackageOptions,
  type PackageOption,
} from '../data/packages';
import {
  loadPackageOptions,
  PACKAGE_OPTIONS_STORAGE_KEY,
} from '../data/packageService';

export const PackagesSection: React.FC = () => {
  const [duration, setDuration] = useState<'one-day' | 'two-day'>('one-day');
  const [packageOptions, setPackageOptions] = useState<PackageOption[]>(getDefaultPackageOptions);
  const [packageLoadError, setPackageLoadError] = useState('');
  const whatsappMessage = encodeURIComponent(
    'Hello Harish Photo Studios, I would like to enquire about the Milestone Temple Events packages. Please share availability and details.'
  );
  const durationLabel = duration === 'one-day' ? 'One Day' : 'Two Day';

  useEffect(() => {
    let active = true;

    const refreshOptions = () => {
      loadPackageOptions()
        .then((options) => {
          if (!active) return;
          setPackageOptions(options);
          setPackageLoadError('');
        })
        .catch((error: unknown) => {
          if (!active) return;
          setPackageLoadError(
            error instanceof Error ? error.message : 'Package details could not be loaded.'
          );
        });
    };
    const handleStorage = (event: StorageEvent) => {
      if (event.key === PACKAGE_OPTIONS_STORAGE_KEY || event.key === null) refreshOptions();
    };

    refreshOptions();
    window.addEventListener('storage', handleStorage);

    return () => {
      active = false;
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  return (
    <section
      id="packages"
      className="relative border-t border-[#C99B42]/10 bg-gradient-to-b from-[#F3E8D9] via-[#F3E8D9]/25 to-[#F3E8D9] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <article className="flex flex-col overflow-hidden rounded-sm border border-[#C99B42]/25 bg-[#F3E8D9] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
          <div className="relative">
            <img
              src="./images/milestone-temple-events.jpeg"
              alt="Colorful Hindu temple entrance with a gopuram under a clear blue sky"
              className="h-64 w-full object-cover sm:h-80"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#F3E8D9]/85 to-transparent px-6 pb-5 pt-14 sm:px-8"
            >
              <p className="font-[var(--font-engraved)] text-lg font-semibold uppercase tracking-[0.3em] text-[#171310] drop-shadow sm:text-2xl">
                Harish Photography
              </p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.24em] text-[#68182B] drop-shadow sm:text-xs">
                15+ Years of Experience
              </p>
            </div>
          </div>
          <div className="border-b border-[#C99B42]/15 p-5 sm:p-8">
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.35em] text-[#68182B]">
                  Photography Package
                </p>
                <h1 className="font-[var(--font-display)] text-3xl tracking-[0.03em] text-[#171310] sm:text-5xl">
                  Milestone Temple Events
                </h1>
                {packageLoadError && (
                  <p role="status" className="mt-2 max-w-xl text-xs text-[#68182B]">
                    Live package information is unavailable; showing the default details.
                  </p>
                )}
              </div>
              <div
                className="inline-flex w-full rounded-sm border border-[#C99B42]/30 p-1 sm:w-fit"
                role="group"
                aria-label="Select package duration"
              >
                {([
                  { value: 'one-day', label: 'One Day Package' },
                  { value: 'two-day', label: 'Two Day Package' },
                ] as const).map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={duration === option.value}
                    onClick={() => setDuration(option.value)}
                    className={`flex-1 px-1 py-2.5 text-xs font-semibold uppercase tracking-[0.03em] transition-colors sm:flex-none sm:px-4 sm:text-sm sm:tracking-[0.1em] ${
                      duration === option.value
                        ? 'bg-[#68182B] text-[#FFFFFF]'
                        : 'text-[#171310] hover:text-[#68182B]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-sm leading-relaxed text-[#171310]">
                {durationLabel} photography coverage for temple ceremonies and milestone celebrations.
              </p>

              <div className="mt-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#68182B]">
                  Package Options
                </p>
                <div className="mt-3 space-y-3">
                  {packageOptions.map((option, index) => (
                    <section
                      key={option.id}
                      className="border border-[#C99B42]/20 px-4 py-4 sm:px-5"
                      aria-labelledby={`package-option-${index + 1}`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <h3
                          id={`package-option-${index + 1}`}
                          className="text-sm font-semibold leading-relaxed text-[#171310]"
                        >
                          {index + 1}. {option.name}
                        </h3>
                        <p className="shrink-0 text-lg font-semibold text-[#68182B]">
                          {formatPackageAmount(
                            duration === 'one-day' ? option.oneDayAmount : option.twoDayAmount
                          )}
                        </p>
                      </div>
                      <ul className="mt-3 space-y-1.5 pl-5 text-sm leading-relaxed text-[#171310]">
                        {option.features.map((feature) => (
                          <li key={feature} className="list-disc">
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <a
                        href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
                          `Hello Harish Photo Studios, I would like to choose the ${durationLabel} Package ${index + 1}: ${option.name} (${formatPackageAmount(duration === 'one-day' ? option.oneDayAmount : option.twoDayAmount)}). Included: ${option.features.join('; ')}. Please share availability and booking details.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center justify-center gap-2 rounded-sm border border-[#C99B42]/35 bg-[#68182B] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF] shadow-[0_6px_20px_rgba(104,24,43,0.25)] transition-colors hover:bg-[#7D2037]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Choose this package on WhatsApp
                      </a>
                    </section>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C99B42]/30 bg-[#F3E8D9]/70 px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#171310] transition-colors hover:bg-[#F3E8D9]"
              >
                <Phone className="h-4 w-4 text-[#C99B42]" />
                Call
              </a>
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm border border-[#C99B42]/35 bg-[#68182B] px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFFFFF] transition-colors hover:bg-[#7D2037]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
