# Contexto del proyecto (traído desde Claude.ai)

Esta carpeta reúne todo lo decidido en la conversación de diseño con Claude en claude.ai,
para continuar el trabajo en VS Code con la extensión de Claude Code sin perder contexto.

| Archivo                                  | Qué contiene                                                            |
| ---------------------------------------- | ----------------------------------------------------------------------- |
| `01-historial-y-decisiones.md`           | Qué se pidió, qué se probó, qué se descartó y por qué                   |
| `02-sistema-de-diseno.md`                | Colores, tipografía, logotipo, espaciado, componentes y reglas de UI    |
| `03-especificacion-prototipo.md`         | La página aprobada sección por sección, con interacciones y animaciones |
| `04-plan-y-prompt-claude-code.md`        | Plan por fases y prompts listos para pegar en Claude Code               |
| `referencia/prototipo-inicio.dc.html`    | Código fuente del prototipo aprobado (formato del lienzo de Claude)     |
| `referencia/logotipo-propuestas.dc.html` | Las tres propuestas de logotipo; se eligió la A                         |
| `referencia/sistema-visual.dc.html`      | Lámina del sistema visual con el logotipo elegido                       |

Prototipo navegable en línea (solo con tu cuenta de Claude):
https://claude.ai/artifact/7FCT1JbA9CGsidMN2MRQdL

## Cómo usarlo en VS Code

1. Abre esta carpeta del proyecto en VS Code con la extensión **Claude Code** instalada.
2. Claude Code lee `CLAUDE.md` al iniciar, y este apunta a estos documentos.
3. Para arrancar la implementación, copia el prompt de la Fase 1 de `04-plan-y-prompt-claude-code.md`.

## Estado actual del código

El código en `src/` es la **primera versión** (estilo neumórfico con Split View fijo). Esa dirección
visual **fue reemplazada** por el prototipo aprobado. Se conservan y se reutilizan: el motor de tarifas
(`src/lib/tarifas.ts`, `festivos.ts`, `fechas.ts`, `whatsapp.ts`) con sus pruebas, el contenido en
`src/content/`, las imágenes optimizadas en `public/images/` y la configuración de exportación estática.
