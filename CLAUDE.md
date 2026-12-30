# PCM Board Exam Prep App — Project Rules & Architecture

## 1. Core Engineering & Offline Standards
- **100% Offline & Zero External Dependencies:** Pure HTML5, CSS3, and vanilla ES6+ JavaScript only. No npm, React, Tailwind, Bootstrap, Google Fonts, MathJax CDN, or external SVG/icon links. Must open directly via `file://`.
- **Classic Scripts Only (`file://` safe):** NEVER use `export`, `import`, or `<script type="module">`. Browsers block ES modules over `file://` due to CORS. Load scripts sequentially at the bottom of `index.html`:
  ```html
  <script src="questions.js"></script>
  <script src="app.js"></script>
  ```
- **Global Data Exponents:** Expose `window.QUESTION_BANK` and `window.FORMULA_SHEET` directly on `window` in `questions.js`. Do NOT register Service Workers.

## 2. Security & DOM Protocol
- **Zero XSS:** NEVER use `innerHTML` for user-created content, custom questions, search queries, or imported JSON data. ALWAYS use `textContent` or `document.createElement`.
- **No Unsafe Execution:** NEVER use `eval()`, `new Function()`, or inline `onclick=""` HTML attributes. Wire all event listeners using `addEventListener` inside `app.js`.
- **Persistence Safety:** Wrap every `localStorage` read/write (`pcm_board_prep_v1`) in `try/catch` blocks with safe default object fallbacks.
- **Strict JSON Validation:** Validate imported JSON strictly (reject non-objects, missing arrays, invalid `answerIndex` outside `0..3`, empty option strings, or prototype pollution keys like `__proto__`, `constructor`, `prototype`).

## 3. Apple HIG Dark Mode UI Palette & System
- **Canvas & Surface Tokens:**
  - `--bg-canvas`: `#000000` (Pure dark base)
  - `--bg-surface`: `#1C1C1E` (Apple secondary dark surface)
  - `--bg-elevated`: `#2C2C2E` (Active pill / hover / modal background)
  - `--border-hairline`: `rgba(255, 255, 255, 0.10)` (1px separator)
  - `--accent`: `#0A84FF` (Apple system blue)
  - `--accent-soft`: `rgba(10, 132, 255, 0.16)`
  - `--text-primary`: `#F5F5F7`
  - `--text-secondary`: `#98989D`
  - `--success`: `#30D158` (Apple system green)
  - `--error`: `#FF453A` (Apple system red)
  - `--warning`: `#FFD60A` (Apple system yellow)
- **Geometry & Responsive Specs:**
  - Standard Apple HIG radii (`16px` cards, `12px` option buttons, `999px` pills).
  - Minimum `48px` tap target height for all touch interactive elements.
  - `font-variant-numeric: tabular-nums` on all timers, scores, and counters.
  - Monospace font stack for Boolean truth tables: `"SF Mono", "Cascadia Code", Consolas, monospace`.
  - Wrap wide truth tables and long equations in `overflow-x: auto` so 360px portrait mobile screens never cause horizontal page scroll.
  - Smooth 180ms cubic-bezier GPU transitions; respect `@media (prefers-reduced-motion: reduce)`.

## 4. Timers & Keyboards
- **Drift-Free Sprint Clock:** Calculate remaining time using `targetEndTime - Date.now()`. Always run `clearInterval` on sprint submit, cancel, tab switch, or modal exit.
- **Keyboard Shortcuts:** `1–4` / `A–D` (select options), `Enter` (next/submit), `F` (toggle flag to Vault). MUST be ignored when focus is inside any `input`, `textarea`, or `select` element.

## 5. Maharashtra HSC Syllabus & Calculation Rules
- **Conical Pendulum:** Distinguish **String Tension (`F_T`)** from **Time Period (`T`)**.
- **Thermodynamics Work Conventions:** Explicitly state **Physics (`W = +PΔV`)** vs **Chemistry (`W = -PΔV`)**.
- **Unicode Math Symbols:** Use clean standard Unicode (`π √ θ ω Δ λ ν × ÷ ≤ ≥ ± → ↔ ∧ ∨ ¬ ≡ ² ³ ₀ ₁`).
- **Zero Placeholders:** Zero TODO comments, zero truncated arrays, zero incomplete answer keys.
