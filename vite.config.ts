import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages base path:
//   - User/Org pages (`<user>.github.io`) → base must be "/".
//   - Project pages (`<user>.github.io/<repo>/`) → base must be "/<repo>/".
// The deploy workflow injects `BASE_PATH` from the repo name so this works
// out of the box for forks/renames; locally it falls back to "/".
const base = process.env.BASE_PATH ?? '/';

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react()],
  build: {
    target: 'es2022',
    sourcemap: true,
  },
});
