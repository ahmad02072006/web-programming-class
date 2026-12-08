import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base './' keeps asset paths relative so it works at /web-programming-class/week14_2/
export default defineConfig({ plugins:[react()], base:'./', build:{ outDir:'..', emptyOutDir:false, assetsDir:'assets' } });
