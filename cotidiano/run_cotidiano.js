// Cotidiano (teste extra): node cotidiano/run_cotidiano.js → cotidiano/RESULTADOS_COTIDIANO.md. Pode interromper e rodar de novo.
process.chdir(__dirname);
'use strict';
const fs = require('fs'), os = require('os'), { spawn } = require('child_process');
fs.mkdirSync('results', { recursive: true });
const JOBS = Math.max(2, Math.min(16, os.cpus().length - 2)), NP = 8, t0 = Date.now(), LOG = 'results/progresso.log';
const log = s => { const l = `[${new Date().toLocaleTimeString()}] ${s}`; console.log(l); fs.appendFileSync(LOG, l + '\n'); };
const env = { ...process.env, CTM_NOHINT: '1' };
function fase(nome, jobs) { return new Promise(res => { const fila = jobs.filter(j => !fs.existsSync(j.feito)), total = fila.length; let ativos = 0, feitos = 0;
  log(`${nome}: ${total} tarefas pendentes, ${JOBS} em paralelo.`); if (!total) return res();
  const prox = () => { if (!fila.length) { if (!ativos) res(); return; } const j = fila.shift(); ativos++; const t1 = Date.now();
    spawn(process.execPath, j.args, { env, stdio: ['ignore', fs.openSync(j.feito.replace('.json', '.out'), 'w'), 'inherit'] }).on('exit', c => { ativos--; feitos++;
      log(`  ${j.args.slice(1).join(' ')} ${c === 0 ? 'ok' : 'ERRO ' + c} (${((Date.now() - t1) / 60000).toFixed(1)} min) — ${feitos}/${total}`); prox(); }); };
  for (let k = 0; k < JOBS; k++) prox(); }); }
(async () => {
  const G = [];
  for (const mix of ['misto', 'acidentes']) for (const g of ['g_360', 'gv_360', 'g_180', 'aprendidas', 'g_60', 'gv_60'])
    for (let p = 0; p < NP; p++) G.push({ args: ['metodos.js', mix, g, String(p), String(NP)], feito: `results/${mix}_${g}_${p}.json` });
  await fase('1/2 métodos', G);
  log('2/2 tabelas…'); await new Promise(r => spawn(process.execPath, ['analise.js'], { stdio: 'inherit' }).on('exit', r));
  log(`Pronto em ${((Date.now() - t0) / 3600000).toFixed(1)} h. Resultados: cotidiano/RESULTADOS_COTIDIANO.md`);
})();
