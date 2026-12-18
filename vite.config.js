import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  // Override with VITE_BASE_PATH when deploying under a different URL path.
  // The default matches this repository's GitHub Pages project site.
  base: process.env.VITE_BASE_PATH || '/pokemon-tcg-resources-v2/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(process.cwd(), 'index.html'),
        deckComparison: resolve(process.cwd(), 'content/deck-comparison.html'),
        printableSpecialConditionRules: resolve(
          process.cwd(),
          'content/printable-special-condition-rules.html',
        ),
        specialConditionRules: resolve(
          process.cwd(),
          'content/special-condition-rules.html',
        ),
        turnActions: resolve(process.cwd(), 'content/turn-actions.html'),
      },
    },
  },
});
