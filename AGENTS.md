# Semester Map skill

This repository holds a skill for AI coding agents: instructions and an engine for turning a semester of university courses into one interactive page of linked revision notes.

If a user asks you to build, extend or change such a notes project:

1. Read `semester-starmap/SKILL.md` in full and follow it. Read the files under `semester-starmap/references/` as each step calls for them.
2. On the first run in a project, ask the user the three questions under "Before any work: ask the user" in SKILL.md (how the files arrive, figures or not, effort level with its token estimate) before doing anything else.
3. Create a new project with `node semester-starmap/scripts/init-project.js <target folder>`. Do not edit the files under `semester-starmap/assets/starter/` in place; they are the template that projects are copied from.

The skill does not depend on one product. Where it names something you do not have (subagents, a browser you can drive, a tool for asking questions, artifact publishing), use the fallback listed under "Any agent can run this" in SKILL.md.
