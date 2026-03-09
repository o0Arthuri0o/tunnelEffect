// @ts-check
import { defineConfig } from '@rsbuild/core';

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  html: {
    tags: [
      { tag: 'script', attrs: { src: 'https://cdn.jsdelivr.net/npm/three@0.131/examples/jsm/' } },
    ],
  },
});
