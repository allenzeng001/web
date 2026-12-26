// A calm backdrop: an original illustration of a green hill under a blue sky.
export default function Scene() {
  return (
    <div className="backdrop" aria-hidden="true">
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1b5cc6"/><stop offset="0.5" stopColor="#4b93e4"/><stop offset="0.8" stopColor="#9fcdf5"/><stop offset="1" stopColor="#cfe7fb"/></linearGradient>
<linearGradient id="hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#86cc47"/><stop offset="0.45" stopColor="#4fa22c"/><stop offset="1" stopColor="#2a6a1a"/></linearGradient>
<linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#86c562"/><stop offset="1" stopColor="#5aa63a"/></linearGradient>
<filter id="soft" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="12"/></filter>
<filter id="softer" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="30"/></filter>
<clipPath id="hillclip"><path d="M0 650 C 200 580 430 540 720 555 C 1020 572 1320 640 1600 670 L1600 900 L0 900 Z"/></clipPath>
</defs>
<rect width="1600" height="900" fill="url(#sky)"/>
<g filter="url(#softer)" fill="#fff" opacity="0.55"><ellipse cx="700" cy="340" rx="300" ry="22"/><ellipse cx="1000" cy="430" rx="260" ry="18"/><ellipse cx="250" cy="390" rx="260" ry="20"/><ellipse cx="1400" cy="190" rx="200" ry="16"/></g>
<g filter="url(#soft)" fill="#fff" opacity="0.92"><ellipse cx="300" cy="200" rx="230" ry="46"/><ellipse cx="430" cy="160" rx="150" ry="50"/><ellipse cx="560" cy="205" rx="200" ry="40"/><ellipse cx="180" cy="228" rx="140" ry="30"/><ellipse cx="980" cy="130" rx="200" ry="38"/><ellipse cx="1100" cy="100" rx="130" ry="36"/><ellipse cx="1230" cy="142" rx="170" ry="34"/><ellipse cx="1350" cy="292" rx="230" ry="44"/><ellipse cx="1230" cy="322" rx="150" ry="30"/><ellipse cx="1480" cy="322" rx="140" ry="28"/></g>
<path d="M0 600 C 250 570 600 560 900 585 C 1200 610 1450 600 1600 612 L1600 900 L0 900 Z" fill="url(#far)"/>
<path d="M0 650 C 200 580 430 540 720 555 C 1020 572 1320 640 1600 670 L1600 900 L0 900 Z" fill="url(#hill)"/>
<g clipPath="url(#hillclip)">
<path d="M100 650 C 300 580 560 552 780 566 C 560 624 300 656 100 656 Z" fill="#d3f58a" opacity="0.35" filter="url(#softer)"/>
<path d="M900 760 C 1150 700 1400 720 1700 760 L1700 920 L900 920 Z" fill="#1f5a14" opacity="0.35" filter="url(#softer)"/>
</g>
      </svg>
    </div>
  );
}
