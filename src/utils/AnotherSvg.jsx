const AnotherSvg = () => {
  return (
    <div>
      <svg
        width="700"
        height="400"
        viewBox="0 0 900 600"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Background  */}
        <rect width="700" height="400" fill="transparent" />

        {/* Laptop Screen  */}
        <rect
          x="180"
          y="80"
          rx="18"
          ry="18"
          width="420"
          height="260"
          fill="#2E2E38"
        />
        <rect
          x="200"
          y="100"
          rx="12"
          ry="12"
          width="380"
          height="220"
          fill="#7C3AED"
        />

        {/* Video Tiles  */}
        {/* Tile 1  */}
        <rect
          x="215"
          y="115"
          rx="10"
          ry="10"
          width="170"
          height="90"
          fill="#FFFFFF"
        />
        <circle cx="255" cy="160" r="20" fill="#FACC15" />
        <rect x="240" y="185" width="30" height="10" rx="5" fill="#94A3B8" />

        {/* Tile 2  */}
        <rect
          x="405"
          y="115"
          rx="10"
          ry="10"
          width="170"
          height="90"
          fill="#FFFFFF"
        />
        <circle cx="445" cy="160" r="20" fill="#FB7185" />
        <rect x="430" y="185" width="30" height="10" rx="5" fill="#94A3B8" />

        {/* Tile 3  */}
        <rect
          x="215"
          y="215"
          rx="10"
          ry="10"
          width="170"
          height="90"
          fill="#FFFFFF"
        />
        <circle cx="255" cy="260" r="20" fill="#60A5FA" />
        <rect x="240" y="285" width="30" height="10" rx="5" fill="#94A3B8" />

        {/* Tile 4  */}
        <rect
          x="405"
          y="215"
          rx="10"
          ry="10"
          width="170"
          height="90"
          fill="#FFFFFF"
        />
        <circle cx="445" cy="260" r="20" fill="#34D399" />
        <rect x="430" y="285" width="30" height="10" rx="5" fill="#94A3B8" />

        {/* Control Bar  */}
        <rect
          x="260"
          y="330"
          rx="20"
          ry="20"
          width="260"
          height="36"
          fill="#6D28D9"
        />
        <circle cx="320" cy="348" r="6" fill="#FFFFFF" />
        <circle cx="390" cy="348" r="6" fill="#FFFFFF" />
        <circle cx="460" cy="348" r="6" fill="#FFFFFF" />

        {/* Laptop Base  */}
        <rect
          x="150"
          y="360"
          rx="14"
          ry="14"
          width="480"
          height="40"
          fill="#1F2937"
        />

        {/* Person (Host)  */}
        <circle cx="690" cy="300" r="22" fill="#FBBF24" />
        <rect x="670" y="325" width="40" height="60" rx="12" fill="#7C3AED" />
        <rect x="660" y="385" width="18" height="40" rx="8" fill="#1F2937" />
        <rect x="702" y="385" width="18" height="40" rx="8" fill="#1F2937" />
      </svg>
    </div>
  );
};

export default AnotherSvg;
