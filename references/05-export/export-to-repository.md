# Phase 5 (Optional): Repository-Adaptive Export

While Phase 5 **defaults** to building a standalone, LLM-reusable HTML Design System ([design-system-framework.md](design-system-framework.md)), this **optional** mode exports approved Phase 4 deliverables from `.simodake-design/preview/<session-slug>/` directly into the **host repository's actual directory structure and tech stack**—without imposing a fixed framework.

## 1. Host Repository Detection & Mapping
Inspect the workspace root (`package.json`, `astro.config.*`, `next.config.*`, `vite.config.*`, `docs/`, `public/`, etc.) to determine:
- **Target Output Directory**: e.g. `src/pages/`, `app/`, `docs/`, or `dist/`—or ask the user if ambiguous.
- **Asset & Route Mapping**: Preserve relative links, favicons, and SVG/media paths cleanly.
- **Local Preview Cleanup**: Strip `<script src="/__feedback-beacon.js"></script>` (or gate behind local dev only) so production builds never emit local beacon requests.

## 2. Export Invariants & Procedural Workflow
Every exported file set $F_{\text{export}}$ must satisfy zero broken internal links ($L_{\text{broken}} = 0$) and zero leftover preview-only beacons ($B_{\text{local}} = 0$):

```text
function export_to_repository(preview_dir, repo_root):
  stack = detect_host_stack(repo_root)
  target_dir = resolve_target_dir(repo_root, stack)
  for file in list_approved_assets(preview_dir):
    content = strip_local_feedback_beacon(file)
    write_adapted_asset(target_dir, file.rel_path, content, stack)
  assert count_broken_links(target_dir) == 0
  return { target_dir, stack, exported_count: len(files) }
```

## Grounded References & Standards
- **W3C**, *HTML Living Standard* & *SVG 2* (portable static asset integrity).
- **Core Web Vitals**, *Core Web Vitals* (clean asset paths and zero-CLS media attributes).
