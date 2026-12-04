# Cotidiano — poucas obstruções (teste extra, sem treino novo)

1 a 3 obstruções por cenário, 100 cenários por condição × K ∈ {1, 3}. Episódio de 12 h inteiro (não para ao estabilizar). **KPI principal: atraso total em veículos-hora (menor é melhor).** Secundário: fração estável média nas 12 h. Diferenças pareadas, IC 95% por bootstrap agrupado por cenário. Ver COTIDIANO.md.

## Condição: 1 a 3 obstruções, mesma mistura de tipos do cenário D

200 episódios (100 cenários). Estabilidade inicial média: 96,9%; cenários já ≥ 80% estáveis no início: 100,0%.

| Método | Atraso (veíc.-h) | Fração estável média | Desobstruções/episódio |
|---|---|---|---|
| Esperar | 3.632 | 97,3% | 0,00 |
| Aleatória | 2.561 | 97,9% | 0,98 |
| Regra: fluxo | 2.183 | 98,1% | 1,22 |
| D1-Q1 | 2.675 | 97,9% | 1,03 |
| D1-DDQN | 2.424 | 98,0% | 1,08 |
| D2P-Q1 | 2.200 | 98,1% | 1,21 |
| Guloso 1 h | 3.598 | 97,3% | 0,08 |
| Guloso 3 h | 3.192 | 97,5% | 0,26 |
| Guloso 6 h | 2.395 | 98,0% | 0,55 |
| Guloso 1 h, por atraso | 3.598 | 97,3% | 0,08 |
| Guloso 6 h, por atraso | 2.398 | 98,0% | 0,56 |

| Comparação (atraso, veíc.-h) | Diferença | IC 95% | Signif.? | Melhor / empate / pior |
|---|---|---|---|---|
| **1. Horizonte** | | | | |
| Guloso 3 h − Guloso 1 h | −406 | −748 a −133 | sim | 19,0% / 81,0% / 0,0% |
| Guloso 6 h − Guloso 1 h | −1.203 | −1.669 a −797 | sim | 47,0% / 53,0% / 0,0% |
| **2. Aprendizado × planejamento curto** | | | | |
| D1-DDQN − Guloso 1 h | −1.174 | −1.566 a −817 | sim | 50,5% / 46,0% / 3,5% |
| D2P-Q1 − Guloso 1 h | −1.399 | −1.865 a −979 | sim | 57,5% / 39,5% / 3,0% |
| **3. Planejamento longo × aprendizado** | | | | |
| Guloso 6 h − D1-DDQN | −29 | −245 a +177 | não | 26,0% / 56,5% / 17,5% |
| Guloso 6 h − D2P-Q1 | +196 | +37 a +376 | sim | 11,5% / 69,5% / 19,0% |
| **4. Retorno futuro** | | | | |
| D1-DDQN − D1-Q1 | −251 | −559 a +27 | não | 23,5% / 46,0% / 30,5% |
| **5. Regra simples** | | | | |
| Regra: fluxo − D1-DDQN | −241 | −426 a −87 | sim | 32,0% / 58,5% / 9,5% |
| **6. Agir ajuda** | | | | |
| D1-DDQN − Esperar | −1.208 | −1.601 a −856 | sim | 54,5% / 45,5% / 0,0% |
| Guloso 6 h − Esperar | −1.237 | −1.702 a −836 | sim | 53,0% / 47,0% / 0,0% |
| **7. Diagnóstico: Guloso escolhendo por atraso** | | | | |
| Guloso 1 h, por atraso − Guloso 1 h | 0 | 0 a 0 | não | 0,0% / 100,0% / 0,0% |
| Guloso 6 h, por atraso − Guloso 6 h | +3 | 0 a +8 | não | 1,0% / 98,0% / 1,0% |
| Guloso 6 h, por atraso − D1-DDQN | −26 | −243 a +182 | não | 27,0% / 55,5% / 17,5% |

## Condição: 1 a 3 acidentes

200 episódios (100 cenários). Estabilidade inicial média: 98,5%; cenários já ≥ 80% estáveis no início: 100,0%.

| Método | Atraso (veíc.-h) | Fração estável média | Desobstruções/episódio |
|---|---|---|---|
| Esperar | 324 | 99,7% | 0,00 |
| Aleatória | 315 | 99,7% | 0,83 |
| Regra: fluxo | 277 | 99,7% | 1,51 |
| D1-Q1 | 267 | 99,7% | 1,42 |
| D1-DDQN | 303 | 99,7% | 1,12 |
| D2P-Q1 | 275 | 99,7% | 1,44 |
| Guloso 1 h | 297 | 99,7% | 0,21 |
| Guloso 3 h | 255 | 99,7% | 0,36 |
| Guloso 6 h | 255 | 99,7% | 0,36 |
| Guloso 1 h, por atraso | 293 | 99,7% | 0,21 |
| Guloso 6 h, por atraso | 255 | 99,7% | 0,36 |

| Comparação (atraso, veíc.-h) | Diferença | IC 95% | Signif.? | Melhor / empate / pior |
|---|---|---|---|---|
| **1. Horizonte** | | | | |
| Guloso 3 h − Guloso 1 h | −42 | −84 a −12 | sim | 18,0% / 82,0% / 0,0% |
| Guloso 6 h − Guloso 1 h | −42 | −84 a −12 | sim | 18,0% / 82,0% / 0,0% |
| **2. Aprendizado × planejamento curto** | | | | |
| D1-DDQN − Guloso 1 h | +5 | −13 a +26 | não | 11,0% / 79,0% / 10,0% |
| D2P-Q1 − Guloso 1 h | −23 | −65 a +9 | não | 15,5% / 73,5% / 11,0% |
| **3. Planejamento longo × aprendizado** | | | | |
| Guloso 6 h − D1-DDQN | −48 | −90 a −16 | sim | 17,5% / 82,0% / 0,5% |
| Guloso 6 h − D2P-Q1 | −20 | −34 a −8 | sim | 16,5% / 82,5% / 1,0% |
| **4. Retorno futuro** | | | | |
| D1-DDQN − D1-Q1 | +36 | +4 a +79 | sim | 12,0% / 73,5% / 14,5% |
| **5. Regra simples** | | | | |
| Regra: fluxo − D1-DDQN | −26 | −53 a −6 | sim | 11,0% / 79,5% / 9,5% |
| **6. Agir ajuda** | | | | |
| D1-DDQN − Esperar | −22 | −36 a −10 | sim | 22,5% / 77,5% / 0,0% |
| Guloso 6 h − Esperar | −69 | −114 a −33 | sim | 36,0% / 64,0% / 0,0% |
| **7. Diagnóstico: Guloso escolhendo por atraso** | | | | |
| Guloso 1 h, por atraso − Guloso 1 h | −4 | −12 a 0 | não | 1,0% / 99,0% / 0,0% |
| Guloso 6 h, por atraso − Guloso 6 h | 0 | 0 a 0 | não | 0,0% / 100,0% / 0,0% |
| Guloso 6 h, por atraso − D1-DDQN | −48 | −90 a −16 | sim | 17,5% / 82,0% / 0,5% |

Negativo = o primeiro método teve menos atraso. As redes foram treinadas com 4 a 12 obstruções e para o KPI de tempo até 80% estável; aqui estão fora dessa faixa (declarado em COTIDIANO.md).
