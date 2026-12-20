## 1. General Philosophy

Build clean, modern, responsive, and maintainable websites.

Follow these principles:

- Prefer simplicity over unnecessary abstraction.
- Use semantic HTML5.
- Use SCSS for all styles.
- Use vanilla JavaScript for interactions.
- Use reusable CSS classes inspired by Bootstrap.
- Avoid unnecessary dependencies and frameworks.
- Prioritize accessibility, performance, and responsive design.
- Keep components modular and reusable.
- Write readable code that is easy to maintain.
- Avoid overengineering.

The goal is to have a lightweight frontend architecture with the consistency and convenience of Bootstrap without requiring Bootstrap itself.

## 2. Technology Stack

Use the following technologies:

- **Static site generator:** Jekyll.
- **Templating:** Liquid.
- **Markup:** HTML5.
- **Styling:** SCSS.
- **JavaScript:** Vanilla JavaScript (ES6+).
- **Icons:** SVG icons or lightweight icon libraries when necessary.
- **Fonts:** Self-hosted fonts or Google Fonts.
- **Build system:** Jekyll and its native asset pipeline.

Do not introduce:

- Bootstrap as a dependency.
- Tailwind CSS.
- jQuery.
- React, Vue, Angular, or other frontend frameworks.
- Large JavaScript libraries for simple interactions.
- CSS-in-JS solutions.

Use browser-native APIs whenever possible.

## 3. Project Structure

Follow a modular Jekyll structure.

```text
.
├── _config.yml
├── _data/
├── _includes/
│   ├── components/
│   │   ├── cards.html
│   │   ├── navbar.html
│   │   └── footer.html
│   ├── sections/
│   └── layouts/
├── _layouts/
│   ├── default.html
│   ├── page.html
│   └── post.html
├── _posts/
├── assets/
│   ├── css/
│   │   └── main.scss
│   ├── js/
│   │   ├── main.js
│   │   └── modules/
│   ├── images/
│   └── fonts/
├── pages/
└── index.html
```

Adapt the structure to the existing project instead of reorganizing everything unnecessarily.

Use Jekyll includes for reusable components and layouts for shared page structures.

## 4. SCSS Architecture

Organize styles into logical modules.

Recommended structure:

```text
_sass/
├── abstracts/
│   ├── _variables.scss
│   ├── _mixins.scss
│   └── _functions.scss
├── base/
│   ├── _reset.scss
│   ├── _typography.scss
│   └── _global.scss
├── layout/
│   ├── _container.scss
│   ├── _grid.scss
│   ├── _header.scss
│   └── _footer.scss
├── components/
│   ├── _buttons.scss
│   ├── _forms.scss
│   ├── _cards.scss
│   ├── _navbar.scss
│   ├── _alerts.scss
│   └── _badges.scss
├── utilities/
│   ├── _spacing.scss
│   ├── _display.scss
│   └── _helpers.scss
└── main.scss
```

Import all modules through `assets/css/main.scss`.

Use SCSS variables for colors, typography, spacing, breakpoints, borders, and shadows.

Example:

```scss
// abstracts/_variables.scss

$primary: #2563eb;
$secondary: #475569;
$success: #16a34a;
$danger: #dc2626;
$warning: #f59e0b;

$body-bg: #ffffff;
$body-color: #1e293b;

$font-family-base:
  system-ui,
  -apple-system,
  sans-serif;

$border-radius: 0.5rem;
$border-color: #e2e8f0;

$container-width: 1200px;

$breakpoint-sm: 576px;
$breakpoint-md: 768px;
$breakpoint-lg: 992px;
$breakpoint-xl: 1200px;
```

Avoid hardcoding repeated values throughout stylesheets.

Use CSS custom properties for design tokens that may need runtime changes, such as themes.

## 5. Bootstrap-Like CSS Class System

Create a reusable class system inspired by Bootstrap.

The classes should be consistent, predictable, and composable.

### 5.1 Containers

Provide responsive containers.

```scss
.container {
  width: 100%;
  margin-inline: auto;
  padding-inline: 1rem;

  @media (min-width: $breakpoint-sm) {
    max-width: 540px;
  }

  @media (min-width: $breakpoint-md) {
    max-width: 720px;
  }

  @media (min-width: $breakpoint-lg) {
    max-width: 960px;
  }

  @media (min-width: $breakpoint-xl) {
    max-width: 1140px;
  }
}

.container-fluid {
  width: 100%;
  padding-inline: 1rem;
}
```

### 5.2 Grid System

Implement a responsive 12-column grid using CSS Grid or Flexbox.

Support classes such as:

```html
<div class="container">
  <div class="row">
    <div class="col-12 col-md-6 col-lg-4">Content</div>

    <div class="col-12 col-md-6 col-lg-4">Content</div>

    <div class="col-12 col-md-12 col-lg-4">Content</div>
  </div>
</div>
```

Required grid classes:

- `.row`
- `.col`
- `.col-1` through `.col-12`
- `.col-sm-1` through `.col-sm-12`
- `.col-md-1` through `.col-md-12`
- `.col-lg-1` through `.col-lg-12`
- `.col-xl-1` through `.col-xl-12`

Also support:

- `.g-0` through `.g-5` for gutters.
- `.row-cols-1`, `.row-cols-2`, `.row-cols-3`, `.row-cols-4`.
- `.offset-md-1` and other useful offset classes.

Use consistent breakpoints.

### 5.3 Flexbox Utilities

Provide common utilities:

```text
.d-flex
.d-inline-flex
.flex-column
.flex-row
.flex-wrap
.flex-nowrap

.justify-content-start
.justify-content-center
.justify-content-between
.justify-content-end

.align-items-start
.align-items-center
.align-items-end

.gap-1
.gap-2
.gap-3
.gap-4
.gap-5
```

### 5.4 Display Utilities

```text
.d-none
.d-block
.d-inline
.d-inline-block
.d-flex
.d-grid

.d-md-none
.d-md-block
.d-lg-none
.d-lg-block
```

### 5.5 Spacing Utilities

Use a consistent spacing scale.

```text
.m-0 through .m-5
.mt-0 through .mt-5
.mb-0 through .mb-5
.ms-0 through .ms-5
.me-0 through .me-5

.p-0 through .p-5
.pt-0 through .pt-5
.pb-0 through .pb-5
.ps-0 through .ps-5
.pe-0 through .pe-5

.mx-auto
.my-auto
```

Use a predictable spacing scale based on rem units.

### 5.6 Text Utilities

```text
.text-start
.text-center
.text-end

.text-primary
.text-secondary
.text-success
.text-danger
.text-muted

.fw-light
.fw-normal
.fw-medium
.fw-semibold
.fw-bold

.fs-1
.fs-2
.fs-3
.fs-4
.fs-5
.fs-6
```

### 5.7 Width and Height Utilities

```text
.w-25
.w-50
.w-75
.w-100
.w-auto

.h-25
.h-50
.h-75
.h-100
.h-auto

.mw-100
.vh-100
```

Do not create excessive utility classes. Add new utilities only when they solve recurring problems.

## 6. Buttons

Create a consistent button system.

Required classes:

```text
.btn
.btn-primary
.btn-secondary
.btn-success
.btn-danger
.btn-warning
.btn-outline-primary
.btn-outline-secondary
.btn-link

.btn-sm
.btn-lg

.btn-block
.btn-disabled
```

Example:

```html
<button class="btn btn-primary">Get started</button>

<a href="/contact/" class="btn btn-outline-primary"> Contact us </a>

<button class="btn btn-secondary btn-sm">Cancel</button>
```

Button requirements:

- Consistent padding and border radius.
- Visible hover and focus states.
- Smooth transitions.
- Accessible contrast.
- Clear disabled states.
- Minimum comfortable touch target.
- Support buttons and anchor elements.

Avoid styling buttons through element selectors alone.

## 7. Forms

Create reusable form styles.

Required classes:

```text
.form-group
.form-label
.form-control
.form-select
.form-check
.form-check-input
.form-check-label
.form-text
.form-error
.form-help
```

Example:

```html
<div class="form-group">
  <label for="email" class="form-label"> Email address </label>

  <input
    type="email"
    id="email"
    class="form-control"
    placeholder="you@example.com"
    required
  />

  <small class="form-help"> We will never share your email. </small>
</div>
```

Form requirements:

- Consistent heights, padding, borders, and typography.
- Clear focus states.
- Accessible labels.
- Validation states.
- Error messages.
- Responsive layouts.
- Proper disabled and readonly states.

Never use placeholders as a replacement for labels.

## 8. Common Components

Build reusable styles for:

### Cards

```text
.card
.card-header
.card-body
.card-footer
.card-title
.card-text
.card-img
```

### Alerts

```text
.alert
.alert-primary
.alert-success
.alert-danger
.alert-warning
```

### Badges

```text
.badge
.badge-primary
.badge-success
.badge-danger
.badge-warning
```

### Navigation

```text
.navbar
.navbar-brand
.navbar-nav
.nav-link
.navbar-toggler
.navbar-collapse
```

### Other useful components

- Breadcrumbs.
- Pagination.
- Modals.
- Dropdowns.
- Tables.
- Accordions.
- Progress bars.
- Loading indicators.
- Responsive navigation menus.

Implement only the components needed by the project.

## 9. Vanilla JavaScript

Use vanilla JavaScript exclusively.

Use modern ES6+ syntax.

Organize JavaScript into small, independent modules.

Example:

```text
assets/js/
├── main.js
└── modules/
    ├── navigation.js
    ├── dropdown.js
    ├── modal.js
    ├── accordion.js
    └── form-validation.js
```

Main entry point:

```javascript
import { initNavigation } from "./modules/navigation.js";
import { initDropdowns } from "./modules/dropdown.js";

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  initDropdowns();
});
```

JavaScript requirements:

- Avoid global variables.
- Prefer event delegation where appropriate.
- Use `addEventListener`.
- Keep modules independent.
- Handle missing DOM elements gracefully.
- Avoid unnecessary DOM manipulation.
- Use semantic data attributes for JavaScript hooks.

Example:

```html
<button data-toggle="menu" aria-expanded="false">Menu</button>
```

Prefer `data-*` attributes for JavaScript behavior instead of coupling scripts to presentation classes.

Do not use jQuery.

Do not add a JavaScript dependency when browser APIs can accomplish the same task.

## 10. Responsive Design

Use a mobile-first approach.

Default styles should target mobile devices. Expand layouts using media queries.

Standard breakpoints:

```scss
$breakpoint-sm: 576px;
$breakpoint-md: 768px;
$breakpoint-lg: 992px;
$breakpoint-xl: 1200px;
$breakpoint-xxl: 1400px;
```

Requirements:

- No horizontal overflow.
- Images must scale appropriately.
- Navigation must work on mobile.
- Forms must be usable on small screens.
- Typography should scale appropriately.
- Grid layouts must adapt to screen size.
- Buttons and interactive elements must be touch-friendly.

Use CSS Grid and Flexbox instead of floats.

## 11. Design Principles

Prioritize the following:

- Clear visual hierarchy.
- Consistent spacing.
- Readable typography.
- Good contrast.
- Generous whitespace.
- Consistent component styling.
- Subtle animations and transitions.
- Simple, intuitive navigation.

Avoid:

- Excessive gradients.
- Unnecessary shadows.
- Excessive rounded corners.
- Too many competing colors.
- Overly decorative interfaces.
- Inconsistent spacing.
- Arbitrary font sizes.
- Unnecessary animations.

Prefer restrained, professional design.

Do not make every element look like a card.

Use whitespace and typography to establish hierarchy.

## 12. Accessibility

Follow WCAG accessibility guidelines.

Requirements:

- Semantic HTML.
- Correct heading hierarchy.
- Accessible form labels.
- Keyboard navigation.
- Visible focus indicators.
- Meaningful alt attributes.
- Appropriate ARIA attributes when necessary.
- Sufficient color contrast.
- Respect `prefers-reduced-motion`.

Interactive elements must be accessible without a mouse.

## 13. Performance

Keep the website lightweight.

Requirements:

- Minimize JavaScript.
- Avoid unnecessary dependencies.
- Optimize images.
- Use responsive images where appropriate.
- Lazy-load images below the fold.
- Avoid render-blocking scripts.
- Use local assets when practical.
- Minimize unnecessary CSS.
- Prefer CSS transitions over JavaScript animations.

Use `defer` for scripts that do not need to execute during HTML parsing.

## 14. Jekyll and Liquid

Follow Jekyll conventions.

Use:

- `_layouts` for page layouts.
- `_includes` for reusable markup.
- `_data` for structured content.
- `_config.yml` for site configuration.
- Collections for structured content when appropriate.
- Front matter for page metadata.

Use Liquid to avoid duplicating markup.

Example:

```liquid
{% include components/button.html
  text="Learn more"
  url="/about/"
  style="primary"
%}
```

Keep Liquid logic simple.

Avoid excessive nested conditionals and complex template logic.

Prefer moving reusable or complicated logic into appropriate Jekyll plugins or build-time scripts when necessary.

Never duplicate entire page structures when an existing layout or include can be reused.

## 15. Code Quality

Before implementing a feature:

1. Inspect the existing project structure.
2. Identify existing styles and reusable components.
3. Follow existing naming conventions where reasonable.
4. Reuse existing variables and mixins.
5. Avoid introducing duplicate functionality.

When modifying existing code:

- Keep changes focused.
- Avoid unnecessary refactoring.
- Preserve existing functionality.
- Do not introduce dependencies without a strong reason.
- Do not overwrite existing design decisions without justification.

Use clear and descriptive class names.

Prefer component classes for actual UI components and utility classes for small layout adjustments.

## 16. Final Verification

Before considering frontend work complete:

- Build the Jekyll site successfully.
- Check for SCSS compilation errors.
- Check browser console errors.
- Test responsive layouts.
- Test interactive elements.
- Verify keyboard navigation.
- Verify links and image paths.
- Check that no horizontal overflow exists.
- Confirm that existing pages still work.

Run the project's existing tests and build commands whenever available.

---

## Final Rule

Build a small, consistent, reusable frontend design system.

Think Bootstrap in terms of developer experience and consistency, but implement it using custom SCSS, semantic HTML, Jekyll, Liquid, and vanilla JavaScript.

Favor maintainability and simplicity over clever abstractions or unnecessary technology.
