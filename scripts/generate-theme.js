#!/usr/bin/env node

/**
 * Script para generar las variables CSS del tema activo
 * 
 * Uso:
 *   node scripts/generate-theme.js
 * 
 * Este script lee ACTIVE_THEME de src/config/theme.ts
 * y genera las variables CSS listas para copiar en globals.css
 */

import { ACTIVE_THEME, generateGlobalCSS } from "../src/config/theme.js";

console.log("\n╔════════════════════════════════════════════════════════════════╗");
console.log("║       GENERADOR DE VARIABLES CSS - THEME SYSTEM               ║");
console.log("╚════════════════════════════════════════════════════════════════╝\n");

console.log(`📋 Tema Activo: ${ACTIVE_THEME.name}\n`);

console.log("📝 VARIABLES CSS GENERADAS:");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

const cssOutput = generateGlobalCSS(ACTIVE_THEME);
console.log(cssOutput);

console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("\n✅ INSTRUCCIONES:");
console.log("   1. Copia el bloque de arriba");
console.log("   2. Pégalo en src/app/globals.css");
console.log("   3. Reemplaza el contenido existente dentro de '@layer base { :root { ... } }'");
console.log("   4. Reinicia el servidor: pnpm dev\n");

console.log("💡 TIP: Puedes cambiar ACTIVE_THEME en src/config/theme.ts\n");
