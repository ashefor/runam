/*
 * Shared site header and footer.
 *
 * Usage:
 *   <script src="/js/include.js" defer></script>
 *   <site-header></site-header>   ... page content ...   <site-footer></site-footer>
 *
 * Options:
 *   wide                — use the max-w-7xl container (home page); default is max-w-6xl
 *   cta-href, cta-label — override the header CTA button (default: /#waitlist / "Join waitlist")
 *
 * The active nav link is detected from the current URL.
 */
(function () {
  const NAV_LINKS = [
    { href: '/clients', label: 'For clients', slug: 'clients' },
    { href: '/runners', label: 'For runners', slug: 'runners' },
    { href: '/trust', label: 'Trust', slug: 'trust' },
    { href: '/pricing', label: 'Pricing', slug: 'pricing' },
  ];

  function currentSlug() {
    const segments = location.pathname.toLowerCase().split('/').filter(Boolean);
    const match = NAV_LINKS.find((l) => segments.includes(l.slug));
    return match ? match.slug : '';
  }

  class SiteHeader extends HTMLElement {
    connectedCallback() {
      const maxW = this.hasAttribute('wide') ? 'max-w-7xl' : 'max-w-6xl';
      const ctaHref = this.getAttribute('cta-href') || '/#waitlist';
      const ctaLabel = this.getAttribute('cta-label') || 'Join waitlist';
      const active = currentSlug();
      const links = NAV_LINKS.map((l) => {
        const cls = l.slug === active
          ? 'link-underline is-active text-[var(--text-primary)] hover:text-[var(--text-primary)]'
          : 'link-underline hover:text-[var(--text-primary)]';
        return `<a href="${l.href}" class="${cls}">${l.label}</a>`;
      }).join('\n      ');

      this.outerHTML = `
<header class="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-primary)]/85 backdrop-blur-md">
  <nav class="mx-auto flex ${maxW} items-center justify-between px-5 py-4 sm:px-8">
    <a href="/" class="flex items-center gap-2.5">
      <span class="grid h-9 w-9 place-items-center rounded-xl bg-[var(--green-deep)] font-display text-xl font-bold text-[var(--accent-secondary)]">R</span>
      <span class="font-display text-2xl font-bold tracking-tight text-[var(--text-primary)]">Runam</span>
    </a>
    <div class="hidden items-center gap-8 text-sm font-medium text-[var(--text-secondary)] md:flex">
      ${links}
    </div>
    <a href="${ctaHref}" class="rounded-full bg-[var(--green-deep)] px-5 py-2.5 text-sm font-semibold text-[var(--text-inverted)] transition hover:bg-[var(--border-focus)]">
      ${ctaLabel}
    </a>
  </nav>
</header>`;
    }
  }

  class SiteFooter extends HTMLElement {
    connectedCallback() {
      const maxW = this.hasAttribute('wide') ? 'max-w-7xl' : 'max-w-6xl';

      this.outerHTML = `
<footer class="bg-[var(--green-deep)] text-[var(--text-inverted)] border-t border-white/10">
  <div class="mx-auto ${maxW} px-5 py-14 sm:px-8">
    <div class="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
      <div class="max-w-sm">
        <a href="/" class="flex items-center gap-2.5">
          <span class="grid h-9 w-9 place-items-center rounded-xl bg-[var(--accent-secondary)] font-display text-xl font-bold text-[var(--green-deep)]">R</span>
          <span class="font-display text-2xl font-bold tracking-tight">Runam</span>
        </a>
        <p class="mt-4 text-sm leading-relaxed text-[var(--text-inverted)]/70">Everyday tasks, already funded. A two-sided marketplace for verified clients and verified runners across Nigeria.</p>
      </div>
      <div class="grid grid-cols-2 gap-10 sm:grid-cols-3">
        <div>
          <p class="text-xs font-bold uppercase tracking-widest text-[var(--accent-secondary)]">Product</p>
          <ul class="mt-4 space-y-2.5 text-sm text-[var(--text-inverted)]/80">
            <li><a href="/clients" class="hover:text-white">For clients</a></li>
            <li><a href="/runners" class="hover:text-white">For runners</a></li>
            <li><a href="/#apps" class="hover:text-white">Two apps</a></li>
          </ul>
        </div>
        <div>
          <p class="text-xs font-bold uppercase tracking-widest text-[var(--accent-secondary)]">Trust</p>
          <ul class="mt-4 space-y-2.5 text-sm text-[var(--text-inverted)]/80">
            <li><a href="/trust" class="hover:text-white">Trust &amp; safety</a></li>
            <li><a href="/pricing" class="hover:text-white">Pricing</a></li>
            <li><a href="/trust" class="hover:text-white">Dispute policy</a></li>
          </ul>
        </div>
        <div>
          <p class="text-xs font-bold uppercase tracking-widest text-[var(--accent-secondary)]">Get started</p>
          <ul class="mt-4 space-y-2.5 text-sm text-[var(--text-inverted)]/80">
            <li><a href="/#waitlist" class="hover:text-white">Join waitlist</a></li>
            <li><a href="/#apps" class="hover:text-white">Two apps</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div class="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[var(--text-inverted)]/60 sm:flex-row sm:items-center sm:justify-between">
      <p>© 2026 Runam. All rights reserved.</p>
      <p>Set in Barlow Condensed &amp; Manrope.</p>
    </div>
  </div>
</footer>`;
    }
  }

  customElements.define('site-header', SiteHeader);
  customElements.define('site-footer', SiteFooter);
})();
