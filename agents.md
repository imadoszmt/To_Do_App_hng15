# agents.md: Todo App Project Brief

This file is the source of truth for how work is done in this repo.
Read it fully before making any change. Update the checklist at the bottom as you go.

## 1. Goal
Build a simple, clean todo list web app, deploy it live on the web, and keep the code in a private GitHub repo.

## 2. MVP Features (build ONLY these first)
- Add a task
- Mark a task complete / incomplete
- Edit a task's text
- Delete a task
- Persist tasks in the browser (`localStorage`) so they survive a refresh
- Show a count of remaining tasks
- Empty state message when there are no tasks

### Nice-to-have (only after the MVP is live)
- Filters: All / Active / Completed
- "Clear completed" button
- Due dates or priorities
- Dark mode

## 3. Tech Stack
- Plain HTML, CSS, and vanilla JavaScript (no framework, no build step)
- No backend, no database, no external dependencies
- Hosting: static hosting (Vercel, Netlify, Cloudflare Pages, or GitHub Pages) connected to the GitHub repo

## 4. File Structure
```
/
├── index.html      # markup only
├── style.css       # all styling
├── script.js       # all logic
├── agents.md       # this file
├── README.md       # short description + live link
└── .gitignore
```
Do not add files or folders outside this structure without asking.

## 5. Code Style
- Readable, simple code over clever code
- Clear names (`addTask`, `toggleTask`, not `f1`, `doIt`)
- Short comments only where logic is not obvious
- Semantic HTML, accessible labels on inputs and buttons
- Responsive layout that works on mobile and desktop
- Escape or safely insert user text (use `textContent`, never inject raw user input with `innerHTML`)

## 6. Working Rules
1. Make small, focused changes: one feature per step.
2. After each change, explain in 2 to 4 lines what changed and why.
3. Do not add dependencies or libraries without asking first.
4. Do not rewrite working code unless asked.
5. If a requirement is unclear, ask one short question before coding.
6. Never put secrets, API keys, or personal data in the code.
7. Keep the app working at the end of every step.

## 7. Definition of Done (per step)
- Feature works in the browser with no console errors
- Refreshing the page keeps the data
- Layout looks fine on a phone-sized screen
- Change is committed with a clear message (e.g. `feat: add delete task`)
- The checklist below is updated

## 8. Git Workflow
- Commit after every working step
- Commit message format: `feat: ...`, `fix: ...`, `style: ...`, `docs: ...`
- Push to the private repo after each working milestone
- Every push to `main` redeploys the live site

## 9. Task Checklist
Update these as work is completed (`[x]`).

**Setup**
- [ ] Join a team and the Telegram chat
- [ ] Create private GitHub repo and clone it
- [ ] Add `agents.md` and `.gitignore`, first commit

**Build**
- [x] Page skeleton (HTML + CSS)
- [x] Add and display tasks
- [x] Complete / uncomplete tasks
- [x] Edit tasks
- [x] Delete tasks
- [x] localStorage persistence
- [x] Remaining-tasks counter and empty state
- [x] Polish styling and mobile layout

**Ship**
- [ ] Deploy to hosting, get live URL
- [ ] Add live URL to README.md
- [ ] Verify live site works on phone
- [ ] Confirm repo is private and fully pushed
- [ ] Tell the team it's done

## 10. Notes / Decisions Log
(Add short notes here as decisions are made, e.g. chosen host, changes to scope.)
