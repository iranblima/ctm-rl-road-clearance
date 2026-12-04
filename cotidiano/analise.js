// Cotidiano — tabelas: node analise.js → RESULTADOS_COTIDIANO.md
process.chdir(__dirname);
'use strict';
const fs = require('fs'), S = require('../revisao/estat.js');
const ld = re => fs.readdirSync('results').filter(f => re.test(f)).flatMap(f => JSON.parse(fs.readFileSync('results/' + f)));
const key = r => r.i + ':' + r.K, NOME = { g_60: 'Guloso 1 h', g_180: 'Guloso 3 h', g_360: 'Guloso 6 h', gv_60: 'Guloso 1 h, por atraso', gv_360: 'Guloso 6 h, por atraso' };
const f0 = v => isNaN(v) ? '—' : Math.round(v).toLocaleString('pt-BR'), sg0 = v => (v > 0 ? '+' : v < 0 ? '−' : '') + f0(Math.abs(v));
let md = `# Cotidiano — poucas obstruções (teste extra, sem treino novo)\n\n1 a 3 obstruções por cenário, 100 cenários por condição × K ∈ {1, 3}. Episódio de 12 h inteiro (não para ao estabilizar). ` +
  `**KPI principal: atraso total em veículos-hora (menor é melhor).** Secundário: fração estável média nas 12 h. Diferenças pareadas, IC 95% por bootstrap agrupado por cenário. Ver COTIDIANO.md.\n`;
for (const mix of ['misto', 'acidentes']) {
  const M = {}, X = {};
  const A = ld(new RegExp(`^${mix}_aprendidas_\\d+\\.json$`));
  if (A.length) for (const nm of Object.keys(A[0].m)) { M[nm] = new Map(A.map(r => [key(r), r.m[nm]])); }
  for (const g of Object.keys(NOME)) { const R = ld(new RegExp(`^${mix}_${g}_\\d+\\.json$`)); if (R.length) M[NOME[g]] = new Map(R.map(r => [key(r), r])); }
  const ks = Object.values(M)[0] ? [...Object.values(M)[0].keys()].filter(k => Object.values(M).every(m => m.has(k))) : [];
  const info = A.filter(r => ks.includes(key(r)));
  md += `\n## Condição: ${mix === 'misto' ? '1 a 3 obstruções, mesma mistura de tipos do cenário D' : '1 a 3 acidentes'}\n\n${ks.length} episódios (${ks.length / 2} cenários). ` +
    `Estabilidade inicial média: ${S.pc(S.mean(info.map(r => r.stab0)))}; cenários já ≥ 80% estáveis no início: ${S.pc(S.mean(info.map(r => +(r.stab0 >= 0.8))))}.\n\n`;
  md += `| Método | Atraso (veíc.-h) | Fração estável média | Desobstruções/episódio |\n|---|---|---|---|\n`;
  for (const nm of Object.keys(M)) { const v = ks.map(k => M[nm].get(k)); md += `| ${nm} | ${f0(S.mean(v.map(x => x.vh)))} | ${S.pc(S.mean(v.map(x => x.stabMed)))} | ${S.f2(S.mean(v.map(x => x.used)))} |\n`; }
  const CMP = [['1. Horizonte', [['Guloso 3 h', 'Guloso 1 h'], ['Guloso 6 h', 'Guloso 1 h']]],
    ['2. Aprendizado × planejamento curto', [['D1-DDQN', 'Guloso 1 h'], ['D2P-Q1', 'Guloso 1 h']]],
    ['3. Planejamento longo × aprendizado', [['Guloso 6 h', 'D1-DDQN'], ['Guloso 6 h', 'D2P-Q1']]],
    ['4. Retorno futuro', [['D1-DDQN', 'D1-Q1']]], ['5. Regra simples', [['Regra: fluxo', 'D1-DDQN']]],
    ['6. Agir ajuda', [['D1-DDQN', 'Esperar'], ['Guloso 6 h', 'Esperar']]],
    ['7. Diagnóstico: Guloso escolhendo por atraso', [['Guloso 1 h, por atraso', 'Guloso 1 h'], ['Guloso 6 h, por atraso', 'Guloso 6 h'], ['Guloso 6 h, por atraso', 'D1-DDQN']]]];
  md += `\n| Comparação (atraso, veíc.-h) | Diferença | IC 95% | Signif.? | Melhor / empate / pior |\n|---|---|---|---|---|\n`;
  for (const [g, L] of CMP) { md += `| **${g}** | | | | |\n`;
    for (const [a, b] of L) { if (!M[a] || !M[b]) { md += `| ${a} − ${b} | sem resultado | | | |\n`; continue; }
      const p = S.bootCenario(ks.map(k => ({ i: +k.split(':')[0], d: M[a].get(k).vh - M[b].get(k).vh })));
      md += `| ${a} − ${b} | ${sg0(p.mean)} | ${sg0(p.lo)} a ${sg0(p.hi)} | ${S.sig(p)} | ${S.pc(p.win)} / ${S.pc(p.tie)} / ${S.pc(p.loss)} |\n`; } }
}
md += `\nNegativo = o primeiro método teve menos atraso. As redes foram treinadas com 4 a 12 obstruções e para o KPI de tempo até 80% estável; aqui estão fora dessa faixa (declarado em COTIDIANO.md).\n`;
fs.writeFileSync('RESULTADOS_COTIDIANO.md', md); console.log('ok RESULTADOS_COTIDIANO.md');
