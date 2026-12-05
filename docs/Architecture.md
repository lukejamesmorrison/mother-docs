---
title: Architecture
---

# Ecosystem Architecture

Explore how Mother Studio, server hosting, world mods, and programmable-block tools fit together. Documented tools in the map open their guides in a new tab.

<div class="architecture-map">
  <object
    data="/mother-docs/svg/mother-ecosystem-architecture.svg"
    type="image/svg+xml"
    aria-label="Interactive Mother ecosystem architecture map"
    style="display: block; width: 100%; aspect-ratio: 1600 / 1360; background: #0D0706; border: 1px solid #463937; border-radius: 4px;"
  >
    <p>Unable to display the architecture map. <a href="/mother-docs/svg/mother-ecosystem-architecture.svg" target="_blank" rel="noopener noreferrer">Open the SVG in a new tab.</a></p>
  </object>
</div>

<style>
.architecture-map {
  width: calc(100vw - var(--vp-sidebar-width, 20rem) - 48px);
  max-width: 1500px;
  margin-left: calc((100% - min(1500px, calc(100vw - var(--vp-sidebar-width, 20rem) - 48px))) / 2);
}

@media (max-width: 719px) {
  .architecture-map {
    width: calc(100vw - 32px);
    margin-left: calc((100% - (100vw - 32px)) / 2);
  }
}
</style>