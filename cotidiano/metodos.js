// Cotidiano — roda um grupo de métodos: node metodos.js <mix> <grupo> <parte> <nPartes>
//   mix: misto (1–3 obstruções, mesma mistura de tipos do D; sementes 6.000.000+) | acidentes (1–3 acidentes; 6.100.000+)
//   grupo "aprendidas": Esperar, Aleatória, regra "maior fluxo", D1-Q1, D1-DDQN, D2P-Q1 (redes do D, sem treino novo)
//   grupo "gv_<H>": diagnóstico — mesmo Guloso, mas escolhe pelo menor atraso em H min (não pela fração estável)
//   grupo "g_<H>": Guloso só desobstruir, teste de H min, decide a cada 60 min (mesma lógica de confirmacao/metodos.js, modelo perfeito)
'use strict';
const [mix, grupo, part, np] = [process.argv[2], process.argv[3], +process.argv[4], +process.argv[5]];
process.env.CTM_MIX = mix; process.chdir(__dirname);
const fs = require('fs'), E = require('./env.js'), { estado, contaAcoes } = require('../causas_d/comum.js');
const NTE = +process.env.CTM_NTE || 100, BASE = mix === 'acidentes' ? 6100000 : 6000000, KS = [1, 3], sim = E.sim;
const media = a => a.length ? a.reduce((s, v) => s + v, 0) / a.length : 0, res = [];
const reg = (i, K, sc, o) => ({ vh: o.vh, stabMed: media(o.stabs), used: o.used, acoes: contaAcoes(o.epochs) });
if (grupo === 'aprendidas') {
  const { Net, makePolicy } = require('../simulador_d/rl.js');
  const rede = M => makePolicy(Net.from(JSON.parse(fs.readFileSync(`../simulador_d/results/${M}/selected.json`)).net));
  const fluxo = (ep, C) => { const des = C.filter(c => c.type === 'DESOB'); if (!des.length) return { ...C.find(c => c.type === 'WAIT'), dt: 15 };
    des.sort((a, b) => E.importance(b.ev).fluxo - E.importance(a.ev).fluxo); return { ...des[0], dt: 15 }; };
  const POL = { 'Esperar': [E.P.wait, false], 'Aleatória': [E.P.random, false], 'Regra: fluxo': [fluxo, false], 'D1-Q1': [rede('D1-Q1'), true], 'D1-DDQN': [rede('D1-DDQN'), true], 'D2P-Q1': [rede('D2P-Q1'), true] };
  for (let i = 0; i < NTE; i++) { if (i % np !== part) continue; const sc = E.scenario(BASE + i);
    for (const K of KS) { const item = { i, K, n: sc.n, stab0: sc.stab0, tipos: sc.z ? undefined : undefined, m: {} };
      for (const [nm, [p, v]] of Object.entries(POL)) item.m[nm] = reg(i, K, sc, E.runEpisode(sc, K, p, { variavel: v }));
      res.push(item); console.log(mix, i, K, Object.entries(item.m).map(([k, v]) => k + ' ' + v.vh.toFixed(0)).join(' | ')); } }
} else {
  const H = +grupo.split('_')[1], porAtraso = grupo.startsWith('gv_');   // gv_: diagnóstico, escolhe só pelo menor atraso (veíc.-h)
  const pol = (ep, C) => {
    if (C.length === 1) return C[0];
    const st = estado(E, ep), s = st.save(); let best = 0, bs = -1, bv = Infinity;
    C.forEach((c, j) => { st.load(s); ep.apply(c); const v0 = ep.vh; for (let b = 0; b < H / 15 && ep.m < E.NB; b++) ep.advance(15, 0); const dv = ep.vh - v0;
      if (porAtraso ? dv < bv - 1e-6 : (ep.stab > bs + 1e-9 || (Math.abs(ep.stab - bs) <= 1e-9 && dv < bv - 1e-6))) { bs = ep.stab; bv = dv; best = j; } });
    st.load(s); return { ...C[best], dt: 60 };
  };
  for (let i = 0; i < NTE; i++) { if (i % np !== part) continue; const sc = E.scenario(BASE + i);
    for (const K of KS) { const o = E.runEpisode(sc, K, pol, { variavel: false }); res.push({ i, K, n: sc.n, stab0: sc.stab0, ...reg(i, K, sc, o) }); console.log(mix, grupo, i, K, o.vh.toFixed(0), o.used); } }
}
fs.writeFileSync(`results/${mix}_${grupo}_${part}.json`, JSON.stringify(res));
