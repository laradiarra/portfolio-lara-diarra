// Ondas de fundo geradas por fórmula.
// Cada linha é uma soma de duas ondas; a fase muda um pouco de linha para linha,
// então elas se aproximam e se afastam como curvas de nível, em vez de serem
// cópias paralelas.
const BANDS = [
  // faixa de cima: sobe da esquerda para o alto à direita, por trás da árvore
  { lines: 14, start: 90, gap: 15, slope: -0.25, amp: 28, amp2: 8, phase: 0 },
  // faixa de baixo: passa atrás do mapa e dos cards
  { lines: 9, start: 340, gap: 14, slope: -0.12, amp: 20, amp2: 7, phase: 2 },
];

const WIDTH = 680;
const STEP = 8; // distância entre pontos da linha (menor = mais suave)

export function buildWaves() {
  const waves = [];
  BANDS.forEach((band, b) => {
    for (let i = 0; i < band.lines; i += 1) {
      const points = [];
      for (let x = -20; x <= WIDTH + 20; x += STEP) {
        const y =
          band.start +
          i * band.gap +
          band.slope * x +
          band.amp * Math.sin(x * 0.014 + i * 0.18 + band.phase) +
          band.amp2 * Math.sin(x * 0.027 + i * 0.35 + band.phase);
        points.push(`${x} ${y.toFixed(1)}`);
      }
      waves.push({
        key: `${b}-${i}`,
        d: `M${points.join(' L')}`,
        // linhas alternam de intensidade, como na referência
        opacity: Number((0.35 + 0.6 * Math.abs(Math.sin(i * 0.9 + b))).toFixed(2)),
      });
    }
  });
  return waves;
}
