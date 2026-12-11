// Sama dengan config yang dulu ada di <script> index.html (Tailwind CDN).
const v = (n) => `var(--${n})`;
module.exports = {
  content: ['web/index.html', 'web/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        bg: v('bg'), card: v('card'), raised: v('raised'), control: v('control'), line: v('line'),
        muted: v('muted'), t2: v('text-2'), ink: v('ink'), hero: v('hero'), onhero: v('on-hero'),
        onhero2: v('on-hero-2'), heroline: v('hero-line'), moment: v('moment'), accent: v('accent'),
        onaccent: v('on-accent'), cmain: v('chart-main'), csub: v('chart-sub'), pos: v('positive'),
        neg: v('negative'), warn: v('warning'), sel: v('selected'),
      },
      fontFamily: { sans: ['Nunito Sans', 'system-ui', 'sans-serif'], mono: ['PT Mono', 'monospace'] },
    },
  },
};
