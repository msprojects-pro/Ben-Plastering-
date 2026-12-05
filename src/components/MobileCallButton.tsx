import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../data/plasteringData';

export function MobileCallButton() {
  return (
    <a
      href={BUSINESS_INFO.phoneHref}
      aria-label={`Call Ben Platt Plastering on ${BUSINESS_INFO.phoneDisplay}`}
      className="md:hidden fixed bottom-4 right-4 z-40 inline-flex items-center gap-2.5 h-11 px-4 bg-[#202124] text-[#F7F7F5] border border-[#C5C6C8]/40 shadow-lg text-xs font-semibold tracking-wider uppercase hover:bg-[#45464A] transition-colors whitespace-nowrap"
    >
      <Phone className="w-3.5 h-3.5 text-[#C5C6C8]" aria-hidden="true" />
      <span>Call Ben</span>
    </a>
  );
}
