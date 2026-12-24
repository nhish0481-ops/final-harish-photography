import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { GalleryCategory, publicAssetUrl } from '../data/media';
import { BrandLogo } from './BrandLogo';
import { PortfolioSection } from './PortfolioSection';

export const GalleryPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');

  return (
    <div className="min-h-screen bg-[#F3E8D9] text-[#171310]">
      <header className="sticky top-0 z-50 border-b border-[#C99B42]/20 bg-[#68182B] text-[#FFFFFF] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 flex items-center justify-between">
          <a href={publicAssetUrl('index.html')} aria-label="Harish Photo Studios Home">
            <BrandLogo variant="compact" />
          </a>
          <a
            href={publicAssetUrl('index.html')}
            className="inline-flex items-center gap-2 text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[#C99B42] hover:text-[#FFFFFF] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </a>
        </div>
      </header>

      <main>
        <PortfolioSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          fullPage
        />
      </main>
    </div>
  );
};
