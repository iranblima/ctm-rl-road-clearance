# Cenário cotidiano — poucas obstruções (registrado ANTES de rodar, 05/11/2026)

**Pergunta.** O resultado "o horizonte importa" vale também para eventos do dia a dia, com poucas interdições, ou só para eventos
extremos (4 a 12 obstruções, como no cenário D)? Hipótese a testar: com poucas obstruções o horizonte pesa menos e os métodos se aproximam.

**Desenho.** Mesmo ambiente do cenário D (malha, demanda, tipos, tempos de remoção, só esperar/desobstruir), com 3 mudanças:
1. 1 a 3 obstruções por cenário (no D: 4 a 12).
2. Duas condições: **misto** (mesma mistura de tipos do D; sementes 6.000.000+) e **acidentes** (só acidentes; sementes 6.100.000+).
3. Com poucas obstruções a rede quase sempre já está ≥ 80% estável, e o KPI do D (horas até 80%) não se aplica. Por isso o episódio
   roda as 12 h inteiras e o **KPI principal é o atraso total em veículos-hora**; secundário: fração estável média.

100 cenários por condição × K ∈ {1, 3} (com até 3 obstruções, K = 5 e 10 seriam iguais a K = 3).

**Métodos (nada é treinado).** Esperar; Aleatória; regra "maior fluxo"; D1-Q1, D1-DDQN, D2P-Q1 (redes escolhidas no D);
Guloso só desobstruir olhando 1, 3 e 6 h (regra original: maior fração estável, desempate por menor atraso).
Diagnóstico: o mesmo Guloso de 1 h e 6 h escolhendo só pelo menor atraso (porque aqui a fração estável já está alta e
quase não distingue as ações). A regra principal do Guloso não muda.

**Comparações fixadas** (diferença pareada no atraso; IC 95% por bootstrap agrupado por cenário): ver analise.js — horizonte
(3 h e 6 h − 1 h), aprendizado × Guloso 1 h, Guloso 6 h × aprendizado, DDQN − Q1, regra − DDQN, agir − esperar, e o diagnóstico.

**Limitações declaradas.** As redes foram treinadas com 4 a 12 obstruções e para o KPI de tempo até 80%; aqui são usadas fora
dessa faixa. Um desempenho ruim delas pode vir disso, não do método.

Comando: `node cotidiano/run_cotidiano.js`
