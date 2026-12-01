import React from 'react';
import { Link } from 'react-router-dom';
import { EXCEL_BRANDS } from '../data/sizePriceList';

export default function AnnouncementBar() {
  const brandItems = EXCEL_BRANDS.filter((b) => b.id !== 'special-utility');

  return (
    <div className="w-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 text-white font-sans select-none relative z-50 shadow-sm overflow-hidden">
      <div className="py-2 sm:py-2.5 flex items-center">
        <div className="animate-marquee-infinite items-center text-xs sm:text-[13px] font-semibold tracking-wide">
          {[0, 1].map((dup) => (
            <div key={dup} className="inline-flex items-center shrink-0">
              {brandItems.map((brand) => (
                <React.Fragment key={`${dup}-${brand.id}`}>
                  <Link
                    to={`/pages/car-brand-page/${brand.id}`}
                    className="px-3 sm:px-4 hover:text-orange-100 transition-colors whitespace-nowrap"
                  >
                    {brand.name}
                  </Link>
                  <span className="text-orange-200/70 text-[10px]" aria-hidden="true">
                    •
                  </span>
                </React.Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
