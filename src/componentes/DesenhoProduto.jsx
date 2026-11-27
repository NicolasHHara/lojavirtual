// Ilustrações em traço, uma por valor do campo "desenho" vindo da API.
// O preenchimento usa a cor do produto (campo "cor"); o traço é sempre tinta.

const traco = { stroke: "var(--tinta)", strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round" };

function formas(tipo, cor) {
  const f = { ...traco, fill: cor };
  const v = { ...traco, fill: "none" };
  const papel = { ...traco, fill: "var(--papel)" };

  switch (tipo) {
    case "fone":
      return (
        <>
          <path d="M52 112 V96 a48 48 0 0 1 96 0 V112" {...v} strokeWidth={7} />
          <rect x="38" y="104" width="30" height="50" rx="12" {...f} />
          <rect x="132" y="104" width="30" height="50" rx="12" {...f} />
          <path d="M60 112 v34 M140 112 v34" {...v} strokeWidth={2} opacity=".35" />
        </>
      );
    case "intra":
      return (
        <>
          <rect x="44" y="70" width="112" height="76" rx="30" {...papel} />
          <circle cx="78" cy="108" r="20" {...f} />
          <circle cx="122" cy="108" r="20" {...f} />
          <path d="M78 128 v18 M122 128 v18" {...v} />
        </>
      );
    case "teclado":
      return (
        <>
          <rect x="22" y="70" width="156" height="66" rx="8" {...f} />
          {[0, 1, 2].map((l) =>
            Array.from({ length: 9 }).map((_, c) => (
              <rect key={`${l}-${c}`} x={32 + c * 15.5} y={80 + l * 15} width="11" height="10" rx="2" {...papel} strokeWidth={1.6} />
            )),
          )}
        </>
      );
    case "mouse":
      return (
        <>
          <path d="M100 46 c-30 0 -40 26 -40 60 c0 30 16 50 40 50 s40 -20 40 -50 c0 -34 -10 -60 -40 -60z" {...f} />
          <path d="M100 46 v40 M62 86 h76" {...v} />
          <rect x="95" y="58" width="10" height="18" rx="5" {...papel} strokeWidth={2} />
        </>
      );
    case "mousepad":
      return (
        <>
          <path d="M28 124 L60 82 H176 L144 124 Z" {...f} />
          <path d="M28 124 v6 h116 l32 -42 v-6" {...v} />
          <path d="M44 117 L68 88 M130 117 L154 88" {...v} strokeWidth={1.6} strokeDasharray="3 5" opacity=".5" />
        </>
      );
    case "caixa":
      return (
        <>
          <rect x="62" y="40" width="76" height="122" rx="14" {...f} />
          <circle cx="100" cy="76" r="14" {...papel} />
          <circle cx="100" cy="122" r="24" {...papel} />
          <circle cx="100" cy="122" r="8" {...f} />
        </>
      );
    case "microfone":
      return (
        <>
          <rect x="80" y="34" width="40" height="72" rx="20" {...f} />
          <path d="M84 56 h32 M84 70 h32 M84 84 h32" {...v} strokeWidth={1.8} opacity=".55" />
          <path d="M66 92 a34 34 0 0 0 68 0" {...v} />
          <path d="M100 126 V158 M76 162 h48" {...v} strokeWidth={4} />
        </>
      );
    case "luminaria":
      return (
        <>
          <path d="M70 162 h60" {...v} strokeWidth={6} />
          <path d="M100 160 C 100 100, 112 56, 150 52" {...v} strokeWidth={4} />
          <path d="M132 40 L174 52 L160 76 Z" {...f} />
          <path d="M150 74 l-14 30 M160 76 l-4 34" {...v} strokeWidth={1.6} strokeDasharray="2 6" opacity=".5" />
        </>
      );
    case "monitor":
      return (
        <>
          <rect x="24" y="42" width="152" height="94" rx="6" {...f} />
          <rect x="32" y="50" width="136" height="78" rx="2" {...papel} strokeWidth={2} />
          <path d="M100 136 V156 M72 160 h56" {...v} strokeWidth={5} />
        </>
      );
    case "braco":
      return (
        <>
          <rect x="96" y="40" width="78" height="52" rx="4" {...papel} />
          <path d="M40 160 V118 L90 96 L108 66" {...v} strokeWidth={7} />
          <path d="M40 160 V118 L90 96 L108 66" {...traco} stroke={cor} strokeWidth={3} fill="none" />
          <rect x="26" y="158" width="32" height="10" rx="2" {...f} />
          <circle cx="90" cy="96" r="6" {...f} />
        </>
      );
    case "camera":
      return (
        <>
          <rect x="48" y="66" width="104" height="52" rx="26" {...f} />
          <circle cx="100" cy="92" r="17" {...papel} />
          <circle cx="100" cy="92" r="7" {...f} />
          <circle cx="132" cy="84" r="3" fill="var(--tinta)" />
          <path d="M84 118 L76 142 h48 L116 118" {...v} />
        </>
      );
    case "hub":
      return (
        <>
          <rect x="40" y="82" width="120" height="40" rx="10" {...f} />
          <rect x="54" y="96" width="16" height="10" rx="2" {...papel} strokeWidth={2} />
          <rect x="78" y="96" width="16" height="10" rx="2" {...papel} strokeWidth={2} />
          <rect x="102" y="96" width="16" height="10" rx="2" {...papel} strokeWidth={2} />
          <rect x="126" y="97" width="20" height="8" rx="4" {...papel} strokeWidth={2} />
          <path d="M40 102 C 22 102, 22 140, 46 146" {...v} />
        </>
      );
    case "suporte":
      return (
        <>
          <path d="M44 150 L150 72" {...v} strokeWidth={4} />
          <path d="M40 152 L146 74 L156 82 L50 160 Z" {...f} />
          <path d="M60 150 L150 150 L150 90" {...v} strokeWidth={5} />
        </>
      );
    case "carregador":
      return (
        <>
          <rect x="62" y="64" width="76" height="84" rx="14" {...f} />
          <path d="M86 64 V44 M114 64 V44" {...v} strokeWidth={6} />
          <rect x="80" y="118" width="14" height="7" rx="3.5" {...papel} strokeWidth={2} />
          <rect x="106" y="118" width="14" height="7" rx="3.5" {...papel} strokeWidth={2} />
          <path d="M104 82 l-10 16 h12 l-10 16" {...v} strokeWidth={2.4} />
        </>
      );
    case "cabo":
      return (
        <>
          <path d="M44 66 C 44 150, 156 40, 156 134" {...v} strokeWidth={9} stroke={cor} />
          <path d="M44 66 C 44 150, 156 40, 156 134" {...v} strokeWidth={1.6} strokeDasharray="4 4" opacity=".6" />
          <rect x="34" y="36" width="20" height="32" rx="5" {...papel} />
          <rect x="146" y="132" width="20" height="32" rx="5" {...papel} />
        </>
      );
    case "bateria":
      return (
        <>
          <rect x="58" y="38" width="84" height="126" rx="16" {...f} />
          <path d="M78 64 h44" {...v} />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={82 + i * 12} cy="146" r="3" fill={i < 3 ? "var(--papel)" : "none"} stroke="var(--tinta)" strokeWidth={1.6} />
          ))}
        </>
      );
    case "ssd":
      return (
        <>
          <rect x="52" y="56" width="96" height="92" rx="12" {...f} />
          <rect x="64" y="68" width="72" height="68" rx="6" {...v} strokeWidth={1.6} opacity=".5" />
          <circle cx="132" cy="132" r="3.5" fill="var(--papel)" stroke="var(--tinta)" strokeWidth={1.6} />
          <path d="M100 148 v20" {...v} strokeWidth={4} />
        </>
      );
    case "pendrive":
      return (
        <>
          <rect x="74" y="66" width="52" height="96" rx="10" {...f} />
          <rect x="84" y="38" width="32" height="30" rx="3" {...papel} />
          <rect x="91" y="46" width="6" height="6" fill="var(--tinta)" />
          <rect x="103" y="46" width="6" height="6" fill="var(--tinta)" />
          <circle cx="100" cy="144" r="6" {...papel} strokeWidth={2} />
        </>
      );
    case "leitor":
      return (
        <>
          <rect x="44" y="92" width="112" height="44" rx="10" {...f} />
          <path d="M70 92 V54 h40 l12 12 V92" {...papel} />
          <path d="M80 62 v12 M90 62 v12 M100 62 v12" {...v} strokeWidth={2} />
          <path d="M156 114 h20" {...v} strokeWidth={5} />
        </>
      );
    default:
      return <rect x="56" y="56" width="88" height="88" rx="14" {...f} />;
  }
}

export default function DesenhoProduto({ tipo, cor = "#b8b5ad", titulo }) {
  return (
    <svg className="desenho" viewBox="0 0 200 200" role="img" aria-label={titulo || tipo}>
      <ellipse cx="100" cy="176" rx="58" ry="6" fill="var(--tinta)" opacity=".08" />
      {formas(tipo, cor)}
    </svg>
  );
}
