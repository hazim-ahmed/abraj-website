/**
 * ملف إعدادات الألوان والخطوط والهوية البصرية — شركة أبراج الرفاهية القابضة
 * عدّل القيم هنا لتحديث ألوان وخطوط الموقع بالكامل.
 */
window.SITE_THEME = {
  colors: {
    'deep-navy': '#0F1C2E',
    'on-deep-navy': '#FFFFFF',
    'warm-sand': '#C8A97E',
    'on-warm-sand': '#0F1C2E',
    'off-white': '#F7F5F1',
    'on-off-white': '#0F1C2E',
    'stone-gray': '#8A8F98',
    'surface': '#FFFFFF',
    'on-surface': '#0F1C2E',
    'on-surface-muted': '#5C5E64',
    'navy-elevated': '#1A293D',
    'on-navy-elevated': '#F7F5F1',
    'border-subtle': '#E4E2DE',
    'border-navy': '#243144',
    'success': '#2E6F40',
    'on-success': '#FFFFFF',
    'whatsapp': '#1E7E45',
    'on-whatsapp': '#FFFFFF',
  },
  fonts: {
    arabic: '"IBM Plex Sans Arabic"',
    latin: '"Inter"',
  },
};

window.tailwind = window.tailwind || {};
window.tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: window.SITE_THEME.colors,
      borderRadius: {
        sm: '2px',
        DEFAULT: '4px',
        md: '4px',
        lg: '4px',
        full: '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'gutter-2xl': '48px',
        'gutter-3xl': '64px',
        'section-y': '120px',
        'page-margin': '120px',
      },
      fontFamily: {
        display: [window.SITE_THEME.fonts.arabic, 'sans-serif'],
        headline: [window.SITE_THEME.fonts.arabic, 'sans-serif'],
        body: [window.SITE_THEME.fonts.arabic, window.SITE_THEME.fonts.latin, 'sans-serif'],
        label: [window.SITE_THEME.fonts.arabic, window.SITE_THEME.fonts.latin, 'sans-serif'],
        metric: [window.SITE_THEME.fonts.latin, 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['64px', { lineHeight: '76px', fontWeight: '700' }],
        'display-lg-mobile': ['32px', { lineHeight: '40px', fontWeight: '700' }],
        'headline-lg': ['40px', { lineHeight: '52px', fontWeight: '700' }],
        'headline-lg-mobile': ['28px', { lineHeight: '36px', fontWeight: '700' }],
        'headline-md': ['24px', { lineHeight: '34px', fontWeight: '700' }],
        'body-lg': ['18px', { lineHeight: '31px', fontWeight: '400' }],
        'body-md': ['16px', { lineHeight: '27px', fontWeight: '400' }],
        'label-lg': ['15px', { lineHeight: '22px', fontWeight: '600' }],
        'label-sm': ['13px', { lineHeight: '18px', fontWeight: '500' }],
        'metric-lg': ['48px', { lineHeight: '56px', fontWeight: '600' }],
        'metric-lg-mobile': ['32px', { lineHeight: '38px', fontWeight: '600' }],
        'label-en': ['13px', { lineHeight: '18px', fontWeight: '500' }],
      },
      transitionDuration: {
        'state-change': '150ms',
        'surface-enter': '250ms',
        'image-zoom': '500ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'cubic-bezier(0.2, 0, 0, 1)',
        'image-zoom': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
    },
  },
};
