interface PageHeroArtworkProps {
  variant: string;
}

export default function PageHeroArtwork({ variant }: PageHeroArtworkProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-2/3 overflow-hidden text-[#00BFFF]/30 md:block"
      data-variant={variant}
    >
      <svg
        viewBox="0 0 640 480"
        fill="none"
        className="hero-orbit-art absolute right-0 top-0 h-full w-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle
          cx="430"
          cy="240"
          r="156"
          stroke="currentColor"
          strokeDasharray="3 9"
          strokeWidth="1.5"
        />
        <circle
          cx="430"
          cy="240"
          r="112"
          stroke="currentColor"
          strokeOpacity=".6"
        />
        <path
          d="M288 100 380 192m-42 96 92-92m-92 92-98 45m190-93 104 52m-86-152 72-64"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M0 375h228l64-87h92l46-48h210"
          stroke="currentColor"
          strokeOpacity=".65"
        />
        <circle cx="288" cy="100" r="5" fill="currentColor" />
        <circle cx="338" cy="288" r="5" fill="currentColor" />
        <circle cx="522" cy="340" r="5" fill="currentColor" />
        <circle cx="506" cy="88" r="5" fill="currentColor" />
        <circle cx="228" cy="375" r="5" fill="currentColor" />
      </svg>
    </div>
  );
}