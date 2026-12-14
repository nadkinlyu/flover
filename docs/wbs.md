# WBS — Flover (ЛР4)

Иерархическая декомпозиция (≥3 уровня, ≥25 элементов). Правило 100%.  
В GitHub: parent Issues + **Sub-issues** (не плоский список).

```text
1.0 Flover flower e-commerce MVP
├── 1.1 Project initiation package
│   ├── 1.1.1 Project charter document
│   ├── 1.1.2 Stakeholders map
│   ├── 1.1.3 Virtual AI team description
│   ├── 1.1.4 RACI matrix ≥10 activities
│   ├── 1.1.5 Scope baseline
│   └── 1.1.6 Decision log seed
├── 1.2 Requirements analysis package
│   ├── 1.2.1 Stakeholder interview protocol
│   ├── 1.2.2 Requirements registry FR/NFR
│   ├── 1.2.3 User stories ≥8 with AC
│   ├── 1.2.4 Requirements review record
│   ├── 1.2.5 Technical specification
│   └── 1.2.6 MVP definition
├── 1.3 Design package
│   ├── 1.3.1 Information architecture
│   ├── 1.3.2 WBS document
│   ├── 1.3.3 WBS dictionary
│   └── 1.3.4 Traceability matrix
├── 1.4 MVP development package
│   ├── 1.4.1 Catalog page implementation
│   ├── 1.4.2 Product detail page
│   ├── 1.4.3 Cart + localStorage
│   ├── 1.4.4 Checkout without payment
│   └── 1.4.5 Responsive layout pass
├── 1.5 Verification package
│   ├── 1.5.1 Acceptance checklist for Must stories
│   └── 1.5.2 Regression smoke on catalog/cart
└── 1.6 Schedule & delivery package
    ├── 1.6.1 Schedule document
    ├── 1.6.2 Dependencies & CPM A–E
    ├── 1.6.3 Milestones register
    └── 1.6.4 Educational screenshots pack
```

**Подсчёт узлов:** 1 (корень) + 6 (L2) + 27 (листья) = **34** (≥25).

Диаграмма: `educational/lab04/diagrams/wbs-tree.svg` (+ PNG).

Словарь пакетов: `wbs-dictionary.md`.  
Трассировка: `traceability-matrix.md`.
