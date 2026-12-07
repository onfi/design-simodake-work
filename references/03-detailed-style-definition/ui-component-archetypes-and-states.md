# UI Component Archetypes and 8-State Finite State Machine (Index)

Every interactive component is a formal Finite State Machine (FSM) with deterministic visual transitions and motor-safe geometry. Select a component family below and **read its Tier-2 deep-dive file** under `components/`.

---

## 1. The 8-State UI Model
`Default` · `Hover` · `Focus-Visible` ($2-3\text{ px}$ ring, $\text{CR} \ge 3.0:1$) · `Active/Pressed` ($\le 100\text{ ms}$) · `Selected/Checked` · `Disabled` · `Loading` (width-locked) · `Error/Invalid` (hue + icon + message).

---

## 2. Master Selection Index

### Bundled Family Overviews (5)
| Family | Scope | Key Invariants | Deep-Dive Reference |
| :--- | :--- | :--- | :--- |
| **Actions & Buttons** | Primary, Secondary, Ghost, Destructive, Icon, Links | Max 1 Primary/section; $44\times 44\text{ dp}$ hitbox | [actions-and-buttons](components/actions-and-buttons/index.md) |
| **Forms & Validation** | Inputs, labels, `onBlur` validation, error recovery | Single-column flow; persistent labels | [forms-and-validation](components/forms-and-validation/index.md) |
| **Navigation & Wayfinding** | Topbar, Rail, Breadcrumbs, Tabs, Pagination | $n \le 7$; `current` state; keyboard traversal | [navigation-and-wayfinding](components/navigation-and-wayfinding/index.md) |
| **Overlays & Feedback** | Modal, Drawer, Toast, Inline Alert, Skeleton | Focus trapping; `Esc` dismiss; toast $3$–$5\text{ s}$ | [overlays-and-feedback](components/overlays-and-feedback/index.md) |
| **Tables, Cards & Empty** | Data tables, cards, empty/error states | `tabular-nums`; sticky axes; actionable empty states | [tables-cards-and-empty-states](components/tables-cards-and-empty-states/index.md) |

### Granular Component Specifications
| Group | Component | Deep-Dive Reference |
| :--- | :--- | :--- |
| **Actions** | Primary CTA Button | [primary-cta-button](components/primary-cta-button/index.md) |
| **Actions** | Secondary & Ghost Button | [secondary-and-ghost-button](components/secondary-and-ghost-button/index.md) |
| **Actions** | Icon Button & FAB | [icon-button-and-fab](components/icon-button-and-fab/index.md) |
| **Actions** | Segmented Control & Toggle Group | [segmented-control-and-toggle-group](components/segmented-control-and-toggle-group/index.md) |
| **Inputs** | Text Input & Field Anatomy | [text-input-and-field-anatomy](components/text-input-and-field-anatomy/index.md) |
| **Inputs** | Select, Combobox & Autocomplete | [select-combobox-and-autocomplete](components/select-combobox-and-autocomplete/index.md) |
| **Inputs** | Checkbox, Radio & Switch | [checkbox-radio-and-switch](components/checkbox-radio-and-switch/index.md) |
| **Inputs** | Range Slider & Stepper Input | [range-slider-and-stepper-input](components/range-slider-and-stepper-input/index.md) |
| **Inputs** | Date & Time Picker | [date-and-time-picker](components/date-and-time-picker/index.md) |
| **Inputs** | File Dropzone & Upload Progress | [file-dropzone-and-upload-progress](components/file-dropzone-and-upload-progress/index.md) |
| **Navigation** | Top Navbar & Mega Menu | [top-navbar-and-mega-menu](components/top-navbar-and-mega-menu/index.md) |
| **Navigation** | Collapsible Sidebar Rail | [collapsible-sidebar-rail](components/collapsible-sidebar-rail/index.md) |
| **Navigation** | Tabs & Pill Navigation | [tabs-and-pill-navigation](components/tabs-and-pill-navigation/index.md) |
| **Navigation** | Breadcrumbs & Pagination | [breadcrumbs-and-pagination](components/breadcrumbs-and-pagination/index.md) |
| **Navigation** | Command Palette & Search Bar | [command-palette-and-search-bar](components/command-palette-and-search-bar/index.md) |
| **Overlays** | Modal Dialog & Drawer | [modal-dialog-and-drawer](components/modal-dialog-and-drawer/index.md) |
| **Feedback** | Toast, Snackbar & Inline Alert | [toast-snackbar-and-inline-alert](components/toast-snackbar-and-inline-alert/index.md) |
| **Overlays** | Tooltip & Popover | [tooltip-and-popover](components/tooltip-and-popover/index.md) |
| **Data** | Data Table & Skeleton Loader | [data-table-and-skeleton-loader](components/data-table-and-skeleton-loader/index.md) |
| **Media** | Avatar & Avatar Group | [avatar-and-avatar-group](components/avatar-and-avatar-group/index.md) |
| **Status** | Badge, Tag & Chip | [badge-tag-and-chip](components/badge-tag-and-chip/index.md) |
| **Disclosure** | Accordion & Disclosure | [accordion-and-disclosure](components/accordion-and-disclosure/index.md) |
| **Containment** | Card & Divider | [card-and-divider](components/card-and-divider/index.md) |
| **Feedback** | Progress Bar & Spinner | [progress-bar-and-spinner](components/progress-bar-and-spinner/index.md) |
| **Navigation** | Inline & Standalone Link | [inline-and-standalone-link](components/inline-and-standalone-link/index.md) |
| **Actions** | Dropdown & Action Menu | [dropdown-and-action-menu](components/dropdown-and-action-menu/index.md) |

---

## Grounded References & Standards
- **W3C**, *WCAG 2.2 SC 2.5.8 Target Size (Minimum)* ($24\times 24\text{ px}$ AA) & *SC 2.5.5* ($44\times 44\text{ px}$ AAA).
- **W3C**, *WAI-ARIA Authoring Practices Guide (APG)*.
- **Baymard Institute**, *Form & Checkout UX Benchmarks*.

## 3. Procedural 8-State FSM Validator
```text
function validate_component_fsm(component):
  required = {"default", "hover", "focus_visible", "active", "selected", "disabled", "loading", "error"}
  assert required.issubset(component.states)
  assert component.hitbox_w >= 44 and component.hitbox_h >= 44
```
