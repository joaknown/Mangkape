import React, { useEffect, useRef, useState } from 'react';
import { Lock } from 'lucide-react';
import { getSectionPath, SHOP_DETAILS } from '../data/catalog';
import { useShop } from '../context/ShopContext';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { user, isAdmin, openAuthModal } = useShop();
  const bottomSentinelRef = useRef<HTMLDivElement>(null);
  const [atFooterEnd, setAtFooterEnd] = useState(false);

  useEffect(() => {
    const el = bottomSentinelRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setAtFooterEnd(true);
      return;
    }

    const checkScrollBottom = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 32;
      if (nearBottom) {
        setAtFooterEnd(true);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nearBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 32;
        setAtFooterEnd(entry.isIntersecting || nearBottom);
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    window.addEventListener('scroll', checkScrollBottom, { passive: true });
    checkScrollBottom();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', checkScrollBottom);
    };
  }, []);

  const handleFooterAuthAction = () => {
    if (!user) {
      openAuthModal(false);
    } else {
      onNavigate(isAdmin ? 'cms' : 'orders');
    }
  };

  return (
    <footer className="bg-[#FAF9F6] py-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#E6E2D8]">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3.5 mb-3">
              <img
                src={SHOP_DETAILS.logoUrl}
                alt="Mang Kape official logo"
                referrerPolicy="no-referrer"
                className="w-12 h-12 object-contain shrink-0 rounded-full bg-white border border-[#E6E2D8] p-0.5"
              />
              <div>
                <p className="font-display text-lg font-semibold text-[#181615] leading-tight">
                  {SHOP_DETAILS.name}
                </p>
                <p className="text-sm font-medium text-[#B9423A]">
                  {SHOP_DETAILS.tagline}.
                </p>
              </div>
            </div>
            <p className="text-sm text-[#4E4842] max-w-sm leading-relaxed">
              Specialty coffee house and pour-over bar in Roxas City, Capiz, Philippines.
            </p>
          </div>

          <div className="md:col-span-4 space-y-1 text-sm text-[#4E4842]">
            <p className="font-medium text-[#181615] mb-1.5">Hours &amp; Address</p>
            <p>{SHOP_DETAILS.addressLine}</p>
            <p className="font-mono-tabular text-xs">{SHOP_DETAILS.hoursDaily}</p>
          </div>

          <div className="md:col-span-3 flex flex-col gap-2 text-sm text-[#4E4842]">
            <p className="font-medium text-[#181615] mb-0.5">Explore</p>
            {[
              { label: 'Holiday Treats', target: 'holiday-treats' },
              { label: 'Drinks Menu', target: 'menu' },
              { label: 'Coffee Beans', target: 'coffee-beans' },
              { label: 'Our Story', target: 'story' },
              { label: 'Member Account', target: 'orders' },
              { label: 'Location Map', target: 'location' },
            ].map((item) => (
              <a
                key={item.target}
                href={getSectionPath(item.target)}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.target);
                }}
                className="hover:text-[#B9423A] transition-colors w-fit"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#6B645C]">
          <p>© {new Date().getFullYear()} {SHOP_DETAILS.name}. All rights reserved.</p>
          <p>
            Interactive location map integrates Google Maps features subject to the{' '}
            <a
              href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_mcp_codeassist_v1_aistudio"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-[#181615]"
            >
              Google Maps End User Terms
            </a>
            .
          </p>
        </div>

        {/* Bottom End of Footer: Admin Login appears when scrolled down to the footer end */}
        <div
          ref={bottomSentinelRef}
          className={`mt-6 pt-5 border-t border-[#E6E2D8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 transition-all duration-300 ease-out ${
            atFooterEnd
              ? 'opacity-100 translate-y-0 pointer-events-auto'
              : 'opacity-0 translate-y-2 pointer-events-none'
          }`}
        >
          <p className="text-xs text-[#6B645C]">
            {user
              ? `Signed in${isAdmin ? ' · Store Manager access' : ' · Member access'}`
              : 'Shop management access for Mang Kape staff'}
          </p>
          <button
            type="button"
            onClick={handleFooterAuthAction}
            className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] text-xs font-semibold text-white bg-[#DD5F56] hover:bg-[#C44A41] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DD5F56]"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>{!user ? 'Admin Login' : isAdmin ? 'Store Manager' : 'My Account'}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
