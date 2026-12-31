export const AVATARS = [
  {
    id: 1,
    label: 'Studio Portrait',
    bg: '#4f46e5',
    bg2: '#818cf8',
    shirt: '#1e1b4b',
    accent: '#fbbf24',
  },
  {
    id: 2,
    label: 'Sunset Vibes',
    bg: '#ea580c',
    bg2: '#fb923c',
    shirt: '#431407',
    accent: '#fde047',
  },
  {
    id: 3,
    label: 'Emerald Dev',
    bg: '#059669',
    bg2: '#34d399',
    shirt: '#064e3b',
    accent: '#a7f3d0',
  },
  {
    id: 4,
    label: 'Midnight Slate',
    bg: '#0f172a',
    bg2: '#334155',
    shirt: '#0ea5e9',
    accent: '#38bdf8',
  },
];

export function getAvatarDataUri(avatar) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" role="img" aria-label="${avatar.label}">
    <defs>
      <linearGradient id="g${avatar.id}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${avatar.bg}"/>
        <stop offset="100%" stop-color="${avatar.bg2}"/>
      </linearGradient>
    </defs>
    <rect width="240" height="240" rx="120" fill="url(#g${avatar.id})"/>
    <circle cx="195" cy="52" r="22" fill="${avatar.accent}" opacity="0.28"/>
    <circle cx="46" cy="182" r="14" fill="#ffffff" opacity="0.18"/>
    <path d="M52 240c8-46 38-68 68-68s60 22 68 68z" fill="${avatar.shirt}"/>
    <rect x="104" y="138" width="32" height="36" rx="12" fill="#f1c27d"/>
    <circle cx="120" cy="108" r="44" fill="#f6cfa0"/>
    <path d="M76 102c0-32 20-52 44-52s44 20 44 52c-10-16-24-22-44-22s-34 6-44 22z" fill="#1f2937"/>
    <circle cx="104" cy="108" r="5" fill="#1f2937"/>
    <circle cx="136" cy="108" r="5" fill="#1f2937"/>
    <path d="M104 128c8 9 24 9 32 0" fill="none" stroke="#8b5a2b" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
