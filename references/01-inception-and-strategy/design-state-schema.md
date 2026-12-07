# Design State JSON Schema (`.simodake-design/design-state.json`)

Persist all approved 5-phase decisions in `.simodake-design/design-state.json`. Create `.simodake-design/` automatically without asking. State invariants enforce $1 \le \text{currentPhase} \le 5$ and globally unique kebab-case technique IDs.

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://design.simodake.work/schemas/design-state.schema.json",
  "title": "SimodakeDesignState",
  "type": "object",
  "required": ["version", "sessionSlug", "currentPhase", "phases"],
  "properties": {
    "version": { "type": "string", "const": "2.0.0" },
    "sessionSlug": {
      "type": "string",
      "pattern": "^[a-z0-9]+(?:-[a-z0-9]+)*$",
      "description": "Kebab-case summary used for .simodake-design/preview/<sessionSlug>/"
    },
    "medium": {
      "type": "string",
      "enum": ["web", "print", "multi-channel"]
    },
    "currentPhase": { "type": "integer", "minimum": 1, "maximum": 5 },
    "phases": {
      "type": "object",
      "properties": {
        "phase1Brief": {
          "type": "object",
          "properties": {
            "approved": { "type": "boolean" },
            "projectArchetype": { "type": "string" },
            "brandArchetype": { "type": "string" },
            "toneVector": { "type": "object" },
            "uvp": { "type": "string" },
            "primaryKpi": { "type": "string" },
            "guardrails": { "type": "array", "items": { "type": "string" } },
            "iaTopology": { "type": "string" },
            "directives": { "type": "array", "items": { "$ref": "#/$defs/techniqueDirective" } },
            "previewPath": { "type": "string" }
          }
        },
        "phase2RoughCompetition": {
          "type": "object",
          "properties": {
            "approved": { "type": "boolean" },
            "candidates": {
              "type": "array",
              "minItems": 3,
              "maxItems": 5,
              "items": {
                "type": "object",
                "required": ["id", "name", "styleVector"],
                "properties": {
                  "id": { "type": "string" },
                  "name": { "type": "string" },
                  "styleVector": {
                    "type": "array",
                    "minItems": 8,
                    "maxItems": 8,
                    "items": { "type": "number" }
                  },
                  "directives": { "type": "array", "items": { "$ref": "#/$defs/techniqueDirective" } }
                }
              }
            },
            "shownStyles": { "type": "array", "items": { "type": "string" } },
            "selectedCandidateId": { "type": "string" },
            "directives": { "type": "array", "items": { "$ref": "#/$defs/techniqueDirective" } },
            "previewPath": { "type": "string" }
          }
        },
        "phase3DetailedStyle": {
          "type": "object",
          "properties": {
            "approved": { "type": "boolean" },
            "colorSystem": { "type": "string" },
            "typographySystem": { "type": "string" },
            "globalShell": { "type": "string" },
            "logoArchetype": { "type": "string" },
            "motionArchetype": { "type": "string" },
            "directives": { "type": "array", "items": { "$ref": "#/$defs/techniqueDirective" } },
            "previewPath": { "type": "string" }
          }
        },
        "phase4PagesAndAssets": {
          "type": "object",
          "properties": {
            "approved": { "type": "boolean" },
            "pageLayouts": { "type": "object" },
            "assetPaths": { "type": "array", "items": { "type": "string" } },
            "cwvTargets": { "type": "object" },
            "abTestPlan": { "type": "object" },
            "directives": { "type": "array", "items": { "$ref": "#/$defs/techniqueDirective" } },
            "previewPath": { "type": "string" }
          }
        },
        "phase5Export": {
          "type": "object",
          "properties": {
            "approved": { "type": "boolean" },
            "targetDirectory": { "type": "string" },
            "detectedStack": { "type": "string" },
            "exportedFiles": { "type": "array", "items": { "type": "string" } },
            "directives": { "type": "array", "items": { "$ref": "#/$defs/techniqueDirective" } }
          }
        }
      }
    }
  },
  "$defs": {
    "techniqueEntry": {
      "oneOf": [
        {
          "type": "string",
          "pattern": "^@references(?:/[a-z0-9]+(?:-[a-z0-9]+)*)+(?:\\([^)]*\\))?$",
          "description": "Named technique shorthand using skill-root-relative directory path, e.g. @references/02-rough-visual-competition/styles/neo-brutalism(border_px=3, shadow_offset=4)"
        },
        {
          "type": "string",
          "minLength": 1,
          "pattern": "^[^@]",
          "description": "Unnamed technique written as plain prose without a leading @"
        },
        {
          "type": "object",
          "required": ["technique"],
          "properties": {
            "technique": {
              "type": "string",
              "minLength": 1,
              "description": "@<skill-relative-dir>(...) for named techniques, or plain prose without @ for unnamed techniques"
            },
            "params": { "type": "object" },
            "formula": { "type": "string" },
            "note": { "type": "string" }
          }
        }
      ]
    },
    "techniqueDirective": {
      "type": "object",
      "required": ["target", "apply"],
      "properties": {
        "target": {
          "type": "string",
          "minLength": 1,
          "description": "Free-form natural-language description or path of the target part/scope"
        },
        "selector": { "type": "string" },
        "apply": {
          "type": "array",
          "minItems": 1,
          "items": { "$ref": "#/$defs/techniqueEntry" }
        },
        "note": { "type": "string" }
      }
    }
  }
}
```

## Directive Example
```json
{
  "directives": [
    {
      "target": "トップページのヒーローセクション",
      "selector": "main > section.hero",
      "apply": [
        "@references/00-layout-primitives/cover(min_height=100dvh, center_slot=h1)",
        {
          "technique": "@references/02-rough-visual-competition/styles/neo-brutalism(border_px=3, shadow_offset=4)",
          "note": "CTAボタンのみシャドウを6pxに強調する"
        },
        "ファーストビューのコピーは左揃えで余白を広めにとる"
      ],
      "note": "モバイルでは縦積みにしてスクロール誘導アイコンを下端に固定する"
    }
  ]
}
```
## Procedural State Validation
```text
function validate_directives(directives):
  for d in directives or []:
    assert len(d.target) >= 1 and len(d.apply) >= 1
    for entry in d.apply:
      val = entry if is_string(entry) else entry.technique
      if val.startswith("@"):
        assert matches_named_technique_syntax(val)
      else:
        assert len(val) >= 1

function validate_state(state):
  assert state.version == "2.0.0" and 1 <= state.currentPhase <= 5
  assert matches_kebab_case(state.sessionSlug)
  for phase in state.phases:
    validate_directives(phase.directives)
    if phase.candidates:
      for cand in phase.candidates:
        validate_directives(cand.directives)
  return true
```

## Grounded References & Standards
- **JSON Schema Draft 2020-12** (`$schema`, `$id`, `required`, `properties`).
