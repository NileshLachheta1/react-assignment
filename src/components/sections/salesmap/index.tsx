
function SalesMap() {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col">
      <h2 className="font-bold text-gray-800 mb-3">Sales Mapping by Country</h2>
      <div className="flex-1 flex items-center justify-center">
        {/* Simplified SVG world map silhouette */}
        <svg viewBox="0 0 400 220" className="w-full" style={{ maxHeight: 160 }}>
          {/* Ocean background */}
          <rect width="400" height="220" fill="#f0f9ff" rx="12" />
          {/* Simplified continent blobs */}
          {/* North America */}
          <ellipse cx="90" cy="90" rx="55" ry="45" fill="#fbbf24" opacity="0.85" />
          {/* South America */}
          <ellipse cx="115" cy="160" rx="30" ry="40" fill="#f87171" opacity="0.85" />
          {/* Europe */}
          <ellipse cx="195" cy="75" rx="28" ry="28" fill="#818cf8" opacity="0.85" />
          {/* Africa */}
          <ellipse cx="205" cy="145" rx="30" ry="42" fill="#34d399" opacity="0.85" />
          {/* Asia */}
          <ellipse cx="295" cy="88" rx="65" ry="48" fill="#a78bfa" opacity="0.85" />
          {/* Australia */}
          <ellipse cx="330" cy="165" rx="28" ry="22" fill="#fb923c" opacity="0.85" />
        </svg>
      </div>
    </div>
  );
}


export default SalesMap;