/**
 * Script para generar las variables CSS del tema activo
 * 
 * Ejecutar con: pnpm theme:generate
 */

import { ACTIVE_THEME, generateGlobalCSS } from "../src/config/theme";

function main() {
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

  // También mostrar información resumida del tema
  console.log("📊 RESUMEN DEL TEMA:");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log(`   Nombre: ${ACTIVE_THEME.name}`);
  console.log(
    `   Color Primario: hsl(${ACTIVE_THEME.colors.primary})`
  );
  console.log(
    `   Color Secundario: hsl(${ACTIVE_THEME.colors.secondary})`
  );
  console.log(`   Color de Acento: hsl(${ACTIVE_THEME.colors.accent})`);
  console.log(
    `   Fuente Principal: ${ACTIVE_THEME.typography.fontFamily.sans}`
  );
  console.log(`   Border Radius Base: ${ACTIVE_THEME.radius.md}`);
  console.log("\n");
}

main();
