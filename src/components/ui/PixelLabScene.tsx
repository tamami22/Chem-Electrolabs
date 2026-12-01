export default function PixelLabScene() {
  return (
    <svg
      className="pixel-lab-scene"
      viewBox="0 0 520 360"
      role="img"
      aria-labelledby="pixel-lab-title pixel-lab-description"
      shapeRendering="crispEdges"
    >
      <title id="pixel-lab-title">Laboratorium sel volta</title>
      <desc id="pixel-lab-description">
        Sel volta seng dan tembaga: seng menjadi anode, tembaga menjadi katode, dan elektron mengalir melalui kabel menuju katode.
      </desc>

      <g className="pixel-stars" fill="#d6c8ff" aria-hidden="true">
        <rect x="44" y="44" width="4" height="4" />
        <rect x="162" y="20" width="4" height="4" />
        <rect x="310" y="55" width="4" height="4" />
        <rect x="448" y="32" width="4" height="4" />
        <rect x="475" y="184" width="4" height="4" />
        <rect x="28" y="200" width="4" height="4" />
      </g>

      <path d="M148 154V91H224V66H301V91H374V154" fill="none" stroke="#a78bfa" strokeWidth="8" />
      <rect x="235" y="34" width="56" height="56" fill="#34305b" stroke="#a78bfa" strokeWidth="6" />
      <path d="M254 46V60L243 73H283L272 60V46" fill="none" stroke="#c7ff4a" strokeWidth="6" />
      <rect x="253" y="24" width="20" height="10" fill="#c7ff4a" />
      <rect x="265" y="51" width="4" height="4" fill="#f7f6ff" className="pixel-lab-light" />

      <g fill="#c7ff4a" className="pixel-electrons" aria-hidden="true">
        <rect x="176" y="84" width="8" height="8" />
        <rect x="208" y="84" width="8" height="8" />
        <rect x="320" y="84" width="8" height="8" />
      </g>
      <path d="M182 103H218M326 103H360" stroke="#c7ff4a" strokeWidth="4" />
      <path d="M216 97L226 103L216 109M358 97L368 103L358 109" fill="none" stroke="#c7ff4a" strokeWidth="4" />

      <path d="M148 142V178M374 142V178" stroke="#e7e2ff" strokeWidth="8" />
      <path d="M148 175V283H218M374 175V283H304" fill="none" stroke="#7366a8" strokeWidth="6" />

      <path d="M92 151H204L191 292H105Z" fill="#1b2340" stroke="#b9b0df" strokeWidth="5" />
      <path d="M103 208H194L187 283H111Z" fill="#7a3f2c" opacity="0.78" />
      <path d="M319 151H430L417 292H332Z" fill="#1b2340" stroke="#b9b0df" strokeWidth="5" />
      <path d="M329 208H420L413 283H338Z" fill="#146177" opacity="0.82" />

      <path d="M146 140V242" stroke="#ffad5a" strokeWidth="12" />
      <path d="M374 140V242" stroke="#61e8ff" strokeWidth="12" />
      <rect x="137" y="129" width="18" height="8" fill="#ffad5a" />
      <rect x="365" y="129" width="18" height="8" fill="#61e8ff" />

      <path d="M199 189H217V177H232V165H291V177H306V189H324" fill="none" stroke="#a78bfa" strokeWidth="10" />
      <rect x="215" y="181" width="10" height="8" fill="#61e8ff" />
      <rect x="299" y="181" width="10" height="8" fill="#ffad5a" />

      <g className="pixel-ion-mascots" shapeRendering="crispEdges">
        <rect x="164" y="218" width="28" height="28" fill="#ffad5a" />
        <rect x="170" y="224" width="4" height="4" fill="#101126" />
        <rect x="182" y="224" width="4" height="4" fill="#101126" />
        <rect x="174" y="236" width="8" height="3" fill="#101126" />
        <text x="166" y="263" fill="#ffe0b8" fontSize="12" fontFamily="Pixelify Sans, monospace">Zn²⁺</text>

        <rect x="348" y="218" width="28" height="28" fill="#61e8ff" />
        <rect x="354" y="224" width="4" height="4" fill="#101126" />
        <rect x="366" y="224" width="4" height="4" fill="#101126" />
        <rect x="358" y="236" width="8" height="3" fill="#101126" />
        <text x="350" y="263" fill="#d4faff" fontSize="12" fontFamily="Pixelify Sans, monospace">Cu²⁺</text>
      </g>

      <text x="97" y="321" fill="#ffbd78" fontSize="13" fontWeight="700" fontFamily="Pixelify Sans, monospace">ANODE</text>
      <text x="97" y="340" fill="#ffbd78" fontSize="10" fontFamily="Pixelify Sans, monospace">OKSIDASI</text>
      <text x="335" y="321" fill="#8bf0ff" fontSize="13" fontWeight="700" fontFamily="Pixelify Sans, monospace">KATODE</text>
      <text x="335" y="340" fill="#8bf0ff" fontSize="10" fontFamily="Pixelify Sans, monospace">REDUKSI</text>
      <text x="221" y="208" fill="#ddd4ff" fontSize="9" fontFamily="Pixelify Sans, monospace">JEMBATAN GARAM</text>
      <text x="205" y="120" fill="#d8ff91" fontSize="10" fontFamily="Pixelify Sans, monospace">e⁻ →</text>
    </svg>
  );
}
