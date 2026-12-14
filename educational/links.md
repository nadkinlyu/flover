# Links — Flover educational pack

## Repository

- Repo: https://github.com/nadkinlyu/flover  
- Educational pack: https://github.com/nadkinlyu/flover/tree/cursor/educational-labs-bb7a/educational  
- Docs: https://github.com/nadkinlyu/flover/tree/cursor/educational-labs-bb7a/docs  
- PR: https://github.com/nadkinlyu/flover/pull/14  

## Issues / WBS / Milestones

- Issues: https://github.com/nadkinlyu/flover/issues  
- WBS root (parent): https://github.com/nadkinlyu/flover/issues/27  
- Labels: https://github.com/nadkinlyu/flover/labels  
- Milestones: https://github.com/nadkinlyu/flover/milestones  
- Example Done issue: https://github.com/nadkinlyu/flover/issues/22  
- Example requirement issue: https://github.com/nadkinlyu/flover/issues/26  

## Project (ручное создание — blocker для bot)

**Целевое имя:** `Flover — Project Management`  
**URL:** *ещё нет* — `cursor[bot]` получает `FORBIDDEN` на `createProjectV2` для owner `nadkinlyu`.

### Ручные шаги (владелец `nadkinlyu`)

1. Войти как **nadkinlyu** → https://github.com/users/nadkinlyu/projects  
2. **New project** → Board → title `Flover — Project Management`  
3. Link repository `nadkinlyu/flover`  
4. Status columns: **Backlog, Todo, In progress, Review, Done**  
5. Custom fields:  
   - AI Role (Single select): Analyst, Architect, Developer, Tester, DevOps, Reviewer  
   - AI Executor (Text)  
   - Priority (Single select): High, Medium, Low  
   - Start date (Date), Deadline (Date)  
   - Estimated time (Number), Actual time (Number)  
   - Acceptance (Single select): Pending, Accepted, Rejected  
   - MoSCoW (Single select): Must, Should, Could, Won't  
   - WBS ID (Text), Duration days (Number), Dependencies (Text), Critical (Yes/No)  
6. Views:  
   - **Board** (default Kanban)  
   - **Table** named `Requirements` (filter/group by MoSCoW / requirement issues)  
   - **Table/Board** for WBS (Parent issue / Sub-issue progress if available)  
   - **Roadmap** named `Project Schedule` (Start/Deadline + milestone markers)  
7. Add existing Issues via Add item (URL). Разнести по статусам согласно `[EDU][Backlog|Todo|…]` в заголовках.  
8. Не менять visibility закрытых проектов без разрешения.

После создания вставьте URL Project сюда и в `audit-report.md`.

## Raw screenshot examples

```
https://raw.githubusercontent.com/nadkinlyu/flover/cursor/educational-labs-bb7a/educational/lab01/screenshots/05-repo-readme.png
https://raw.githubusercontent.com/nadkinlyu/flover/cursor/educational-labs-bb7a/educational/lab04/diagrams/wbs-tree.png
https://raw.githubusercontent.com/nadkinlyu/flover/cursor/educational-labs-bb7a/educational/lab05/diagrams/gantt.png
https://raw.githubusercontent.com/nadkinlyu/flover/cursor/educational-labs-bb7a/educational/screenshot-manifest.csv
```
