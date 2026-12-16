import baobaSymbol from '../../assets/brand/simbolo/baoba-negativa.svg';
import { buildWaves } from './heroWaves';
import './HeroArtwork.css';

const TREE = { x: 140, y: 0, width: 420, height: 330 };
const CORE = { x: 352, y: 220 };

// Calculado uma vez só, fora do componente
const WAVES = buildWaves();

function Window({ x, y, w, h, position }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={`hero-art__window hero-art__window--${position}`}>
        <rect width={w} height={h} rx="7" />
        <circle className="hero-art__dot" cx="13" cy="12" r="3" />
        <circle className="hero-art__dot" cx="23" cy="12" r="3" />
        <path d={`M12 26 H${w - 14} M12 38 H${w - 40} M12 50 H${w - 26}`} />
      </g>
    </g>
  );
}

function HeroArtwork() {
  return (
    <div className="hero__art" aria-hidden="true">
      <svg className="hero-art" viewBox="0 0 680 480" preserveAspectRatio="xMidYMid meet">
        <defs>
          {/* As ondas somem suavemente em todas as bordas da arte */}
          <radialGradient id="wave-fade" cx="0.5" cy="0.45" r="0.62">
            <stop offset="0.55" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </radialGradient>
          <mask id="wave-mask">
            <rect width="680" height="480" fill="url(#wave-fade)" />
          </mask>

          <clipPath id="map-front-clip" clipPathUnits="userSpaceOnUse">
            <polygon points="40,250 190,205 330,250 180,295" />
          </clipPath>
          <clipPath id="map-grid-clip" clipPathUnits="userSpaceOnUse">
            <polygon points="40,302 190,257 330,302 180,347" />
          </clipPath>
        </defs>

        {/* 1. Ondas de fundo */}
        <g className="hero-art__contours" mask="url(#wave-mask)">
          {WAVES.map((wave) => (
            <path key={wave.key} d={wave.d} strokeOpacity={wave.opacity} />
          ))}
        </g>

        {/* 2. Árvore */}
        <image
          className="hero-art__tree"
          href={baobaSymbol}
          x={TREE.x}
          y={TREE.y}
          width={TREE.width}
          height={TREE.height}
          preserveAspectRatio="xMidYMid meet"
        />

        {/* 3. Mapa */}
        <g className="hero-art__map" transform="translate(-18 15) scale(0.82 1.2)">
          <polygon className="hero-art__layer hero-art__layer--back" points="40,302 190,257 330,302 180,347" />
          <path
            className="hero-art__grid"
            clipPath="url(#map-grid-clip)"
            d="M78 291 L218 336 M75 313 L225 268 M115 280 L255 324 M110 324 L260 280 M152 268 L292 313 M145 336 L295 291"
          />
          <polygon className="hero-art__layer hero-art__layer--middle" points="40,276 190,231 330,276 180,321" />
          <g className="hero-art__map-top">
            <polygon className="hero-art__layer hero-art__layer--front" points="40,250 190,205 330,250 180,295" />
            <path
              className="hero-art__borders"
              clipPath="url(#map-front-clip)"
              d="M40 250 C56 248 69 246 84 240 C101 241 106 250 122 250 C135 250 139 245 151 245 C165 245 173 252 188 252 C205 252 211 245 227 245 C244 245 252 255 269 255 C288 255 302 247 316 248 L330 250 M190 205 C184 216 199 224 190 235 C185 241 183 247 188 252 C190 263 177 274 183 284 L180 295 M84 240 C94 235 103 230 111 229 M122 250 C130 258 134 273 145 281 M151 245 C149 235 157 228 154 218 M227 245 C235 239 242 233 245 225 M269 255 C267 263 257 271 250 276 M188 252 C197 263 205 273 210 288.5 M227 245 C229 257 239 265 243 273 C245 275 247 276 248 276.5 M84 240 C83 248 86 258 90 265"
            />
          </g>
        </g>

        {/* 4. Conexões */}
        <g className="hero-art__links">
          <path d={`M${CORE.x} ${CORE.y} H478 V311 H500`} />
          <path d={`M${CORE.x} ${CORE.y} V350 H356 V365`} />
          <path d={`M${CORE.x} ${CORE.y} H438 V439 H470`} />
          <circle cx={CORE.x} cy={CORE.y} r="3.5" />
        </g>

        {/* 5. Janelas */}
        <Window x={500} y={280} w={106} h={62} position="top" />
        <Window x={300} y={365} w={112} h={70} position="middle" />
        <Window x={470} y={410} w={108} h={58} position="bottom" />
      </svg>
    </div>
  );
}

export default HeroArtwork;
