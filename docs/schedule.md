# Schedule — Flover (ЛР5)

Календарный план для учебной сети A–E. Старт условный: день 0.

## Прямой / обратный проход

| ID | Dur | Pred | ES | EF | LS | LF | Float |
|----|-----|------|----|----|----|----|-------|
| A | 2 | — | 0 | 2 | 0 | 2 | 0 |
| B | 2 | A | 2 | 4 | 2 | 4 | 0 |
| C | 1 | A | 2 | 3 | 3 | 4 | 1 |
| D | 2 | B, C | 4 | 6 | 4 | 6 | 0 |
| E | 1 | D | 6 | 7 | 6 | 7 | 0 |

- **Критический путь:** A–B–D–E = **7 дней**  
- **Резерв C:** **1 день**  

Формулы (упрощённо):  
`EF = ES + Dur`; `ES = max(EF предшественников)`;  
`LS = LF − Dur`; `LF = min(LS последователей)`; `Float = LS − ES`.

## Диаграммы

- Сеть: `educational/lab05/diagrams/cpm-network.svg` (+ PNG)  
- Гант: `educational/lab05/diagrams/gantt.svg` (+ PNG)  

Подробный разбор: `critical-path.md`.  
Вехи: `milestones.md`.
