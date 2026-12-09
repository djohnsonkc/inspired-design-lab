# ARCH-LOAD-001

- **Statement:** Separating non-runtime documentation from the runtime skill directory reduces unnecessary context exposure.
- **Applies when:** packaging and routing any version of the skill. Only the runtime directory is installed. Everything inside it must be safe and useful enough to tolerate being read on every invocation.
- **Verification:** compare skill context loaded and outputs across conditions in a focused candidate test after Phase 0.
- **Runtime hypothesis:** Fewer skill tokens loaded per run, and no references to meta documents (assessments, READMEs, sharing instructions) in agent outputs.
- **Kind:** Requirement candidate (architecture); applies to the package, not to designs.
- **Evidence strength:** observed in this project, aggregate only. Phase 0 pilot filesystem access times show every file in the skill folder was first read within three seconds of launch. This shows files were opened; it does not show that every agent loaded every file into context (relatime records only the first read, not which agent or how much).
- **Source:** eval/phase0/PROTOCOL.md, "Pilot observations".
- **Source credibility review:** direct observation with the caveats above; partly harness-induced (agents were given the folder path).
- **Runtime effectiveness:** untested. Not to be addressed in v1 or the Phase 0 protocol.
- **Status:** candidate.
