import React from 'react';
import InternalNavigationLink from '@/components/app-router/InternalNavigationLink';

const navigation = [
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Services', href: '#services' },
] as const;

function NavigationItem({ children }: { readonly children: React.ReactNode }) {
  return <li data-wf--footer-link--variant="base" className="footer_nav_li">{children}</li>;
}

function LinkContent({ label }: { readonly label: string }) {
  return <><div data-hover-heading="" className="footer_nav_span u-text-style-h3">{label}</div><div data-footer-arrow="" className="footer_nav_span u-text-style-h3 is-arrow">→</div></>;
}

// Markup only. The legacy ke() initializer remains the sole state, animation,
// scroll-lock, keyboard, and lifecycle owner during this migration unit.
export default function SharedMenuOverlay() {
  return (
    <div className="menu_wrap">
      <div className="menu_contain">
        <ul className="menu_contain_nav u-gap-small u-hflex-left-center">
          <NavigationItem><button id="" data-open-modal="" data-hover-highlight="link" className="footer_nav_text"><LinkContent label="About" /></button></NavigationItem>
          {navigation.map(item => <NavigationItem key={item.href}><InternalNavigationLink href={item.href} navigationHref={item.href === '#work' ? '/#work' : `/${item.href}`} data-hover-highlight="link" className="footer_nav_text w-inline-block"><LinkContent label={item.label} /></InternalNavigationLink></NavigationItem>)}
          <NavigationItem><a href="https://wa.me/6281285313084?text=Hi%20Fadel%2C%20I%27d%20like%20to%20get%20in%20touch" data-hover-highlight="link" target="_blank" rel="noopener noreferrer" className="footer_nav_text w-inline-block"><LinkContent label="Contact" /></a></NavigationItem>
        </ul>
      </div>
      {/* Keep an empty hidden container so legacy menu runtime selectors remain intact. */}
      <div className="menu_popup_collection w-dyn-list" aria-hidden="true" hidden />
      <button data-close-modal="" id="" className="menu_overlay_close" />
    </div>
  );
}
