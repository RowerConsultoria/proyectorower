# CLAUDE.md — Proyecto Rower

Consultoría de **UCAB Consultores** para **Grupo Kenex** (distribución de electrónica: Casio, representada, y Cubitt, propia; VE, PA,
CO, CR, GT y US). PM: Clemencia Abad. **Confidencial: no compartir fuera del equipo.** Este repo es el aplicativo del proyecto: HTML,
CSS y JS sin framework, con Supabase detrás (`kmhwqybqrcjhjeywjgxj`).

**El detalle está en `docs/arquitectura/`: lee el archivo del tema antes de tocar su código** (índice abajo).

| Parte | Qué es | Estado al 16-dic-2026 |
|---|---|---|
| `informe/fase1/` | informe diagnóstico, organigrama, mapa, torre 3D, láminas | entregado |
| `informe/fase2/` | manual de procesos, circuito, arquitectura de IA, estructura To-Be, agente | 187 procesos en 20 macros; To-Be completo, en validación; As-Is en 143 (faltan los macros 1–5 y 16) |
| `informe/fase3/` | reclasificación, descripciones de cargo, evaluación | 91 descripciones en borrador, 13 familias |
| `admin/` | panel interno: censo, fichas, validación, usuarios, asistente IA | en uso |
| `sistema/` | prototipo del producto, con datos inventados | demo |

## Publicar

- **Un push a `main` publica el sitio** en uno o dos minutos (Cloudflare Workers Builds, https://proyectorower.rower.workers.dev).
- **Se publica todo lo que no esté en `.assetsignore`.** Si el navegador no lo pide, tiene que estar ahí. ⚠️ `docs/` debe figurar en ese
  archivo antes de cualquier push: sin esa línea, estos documentos quedan a la vista de cualquiera, sin login.
- **No se publican solos:** las Edge Functions (`npx supabase functions deploy <nombre>`), el esquema (`supabase/schema.sql` y
  `supabase/migraciones/`) ni el agente del manual (`scripts/agente/configurar-agente.mjs`).
  - `ficha` e `indexar` van con `--no-verify-jwt`; `agente`, `asistente` y `extraer-entrevista`, con verificación.
- **Antes de todo push, `BITACORA.md`:** leerla completa, resolver contradicciones y agregar una entrada corta **al final**. Es el único
  registro de avance.
- Otros publican en este repo: `git pull` antes de empezar. Si piden «no push», dejar el commit en local.
- Tras un cambio de fondo en el informe, la torre, `/sistema` o la Fase 2: `python scripts/sincronizar-asistente.py`. Si no, el asistente
  del panel responde con la versión vieja.

## Reglas que no se cambian sin el equipo

- **«Kenex» con una sola «n».** Al dictar: Kuwait es Cubitt, LARQ es Lark, ODU es Odoo, Raúl es Rower.
- **Lo que lee el cliente** habla de roles, no de personas; los nombres solo van en la estructura y donde el dato ya los lleva. Nunca
  nóminas paralelas, pagos entre países ni temas fiscales. La formalización se presenta como habilitación, no como corrección.
- **`Insumos/` es confidencial**: no agregar nada ahí sin decisión del dueño. El repo figura como público (18-sep-2026).
- Los datos personales, las fichas y la evaluación de perfiles viven solo en Supabase; `Fase 3/` queda fuera de git.
- Los códigos de freno del circuito son fijos: no se renumeran ni se reutilizan.
- Los comentarios de los validadores se incorporan con su decisión registrada. El As-Is no se toca al ajustar el To-Be.
- El resumen ejecutivo y el destinatario de portada del informe los decide el equipo.

## Seguridad y datos

- **Toda página nueva lleva en el `<head>` `supabase/sesion.js` con `data-proteger` y su `data-permiso`**, y su nombre en `rotulo()` de
  `acceso/index.html`, antes del comodín `informe`. Sin la guardia queda abierta.
- La guardia protege la pantalla, no el archivo. Lo que cierra el dato es la RLS con `tiene_permiso()`. No reabrir el acceso anónimo.
- El rol vive en `perfiles`, nunca en `user_metadata`. Hay trece permisos, y el catálogo está acoplado al código.
- Una cuenta o un rol puede tener limitados los procesos que ve (`procesos_acceso`, `puede_ver_proceso()`); el agente lo respeta.
- **No hay copias de seguridad ni PITR** (19-sep-2026). Lo que se borra solo vuelve si quedó en `public.historial`.
- La clave de Vault `clave_servicio` y el secreto `ROWER_CLAVE_INTERNA` deben valer lo mismo, o el indexado se detiene.

## Trampas que ya costaron caro

- ⚠️ **No correr `scripts/generar-armazon-fase2.py`** sin pasar antes al mapa v18 los cambios de diciembre: reescribe
  `manual-procesos-datos.js` y borraría `17.11` y los roles homologados. El encabezado del `.js` todavía dice lo contrario.
- **Generados, no se editan a mano:** `circuito-datos.js`, `arquitectura-ia.html` e `ia/orbita-datos.js` (generador fuera del repo),
  `ia/casos-datos.js` (`node scripts/generar-casos-ia.js`) y `manual-versiones.js`.
- Al cambiar un To-Be: commit, `node scripts/generar-versiones-tobe.js`, segundo commit, y subir el `?v=` en `informe-fase2.html`.
- **Lo que el agente publicó desde la plataforma manda sobre el archivo, hasta que el archivo cambia.** Editar
  `estructura-tobe-datos.js` anula la versión publicada; igual con el flujo de un proceso.
- La fuente de las entrevistas es Supabase, no el repo. Enumerar por `id` y leer `dialogo`; los nombres salen deformados.
- La ficha de perfil se guarda entera: un campo que no se pintó borra el dato. No quitar `fundirFicha()` ni `proyectar()`.
- En el informe de Fase 1, editar con anclas largas y únicas, nunca con `<footer>`. Al renumerar, propagar ids `sN-M` y enlaces.
- Producción sirve las páginas sin `.html`: el código que mire la ruta acepta las dos formas.
- Las secciones del manual arrancan cerradas: un guion que lea el DOM debe abrirlas primero.

## Probar

```bash
python -m http.server 8080                         # desde la raíz
python scripts/validar-html.py                     # siempre, antes del commit
node scripts/verificar-diagramas-fase2.js 17       # flujogramas de un macro
python scripts/comprobar-fase2.py 17               # el macro en pantalla
python scripts/comprobar-sistema.py                # /sistema; comprobar-torre.py para la torre
```

- Los de Playwright piden `ROWER_CORREO` y `ROWER_CLAVE` en el entorno.
- `comprobar-agente.py` y `comprobar-validacion-comite.py` corren contra la base real, en bloques que se revierten: con permiso.
- Una comprobación nueva se rompe a propósito primero, para ver que detecta el fallo.

## Dónde está el detalle · `docs/arquitectura/`

Lo que el código cite de `CLAUDE.md` está aquí con el mismo título. Cada frase vale para su fecha.

| Archivo | Secciones |
|---|---|
| `acceso-y-backend.md` | Arquitectura del aplicativo · Acceso (Supabase Auth) · Roles y permisos · Backend — Supabase · El informe como dato consultable |
| `informe-fase1.md` | Front (público) — el informe · Estado del informe (julio) · Orden de las secciones · Deslinde hallazgo / propuesta · El hilo conductor |
| `fase2-manual-y-circuito.md` | Fase 2 — Manual de Procesos: navegación, mapa, circuito, As-Is, prompts, verificación, corpus |
| `fase2-arquitectura-ia.md` | (Fase 2) La órbita, sus documentos y los casos de uso |
| `fase2-estructura.md` | (Fase 2) Estructura To-Be, decisiones pendientes, Capas y Funcionamiento |
| `fase2-validacion-y-agente.md` | (Fase 2) Presentación y guía, validación en el manual, agente IA |
| `fase3-talento.md` | Fase 3 — Talento |
| `panel-admin.md` | Admin (interno) · Densidad de datos en el panel |
| `trabajar-en-el-repo.md` | Qué es este proyecto · Bitácora · Convenciones obligatorias · Flujo de trabajo · Equipo (quién pide qué) |

La sección que sigue se queda aquí, íntegra y al final: `scripts/sincronizar-asistente.py` la lee de este archivo.

### 🟣 `/sistema` — prototipo del producto de Kenex (no del informe)
Prototipo visual e interactivo (sin backend real: datos semilla en memoria del navegador) de la plataforma central de mayoreo y distribución que Kenex debería tener, con una capa de agentes de IA **determinista** (sin LLM) ejecutando dentro de los procesos. Identidad **Cubitt**, no UCAB — es el producto de Kenex, no un documento de consultoría. Arranca en `sistema/index.html` (protegido por `ver.sistema`), HTML/CSS/JS planos sin framework, servido con `python -m http.server 8080`.

- **Enlaces directos (30-sep):** `sistema/index.html?rol=<rol>#/<módulo>[/<vista>]` entra con ese rol (lo guarda como si se eligiera en el selector y lo quita de la URL); un rol que no existe se ignora. Al entrar por enlace directo se muestra el aviso de «datos de demostración», que la portada no alcanza a mostrar. Así llegan los botones «Ver» de la arquitectura de IA.
- **Qué NO es:** punto de venta (vive en el Odoo de cada país) · reemplazo de esos Odoo · ERP contable · nada que toque personas (nómina, evaluación).
- **El ciclo:** desarrollo de producto → catálogo canónico → (sell-out de todos los frentes → demanda real → forecast) → compra internacional (Casio/Cubitt) → recepción en Colón → asignación y reparto → despacho y factura al frente → el frente vende y reporta, cerrando el ciclo. Todos los frentes son clientes mayores de la central, incluidos los países propios; lo que cambia es cómo conectan: **Odoo en tiempo real** (Panamá/Venezuela/Colombia/EE.UU.) o **portal de reporte** (Excel propio, normalizado contra el catálogo canónico) para franquicias/socios/terceros.
- **12 módulos** (`sistema/nucleo/app.js`, objeto `MODULOS`) + 2 portales externos con cromo propio pero los mismos datos (`sistema/portal-vendedor/`, `sistema/portal-cliente/`): dirección · desarrollo de producto · fábricas · compras · logística · inventarios · distribución · comercial · clientes · mapa global (Mapbox vendorizado) · frentes · cimiento (catálogo canónico) · sala de agentes.
- **3 niveles de autonomía de la IA** (calculados por 5 ejes: perímetro/reversibilidad/radio de escritura/dinero/reloj del frente, no opinados): 1 *"preparé…"* (borrador, autonomía plena) · 2 *"hice…"* (bajo riesgo, presupuesto diario, se degrada sola) · 3 *"esto necesita tu firma"* (compromete stock/dinero — 100% del trabajo, 0% de la decisión). Ninguna acción nace autónoma; sube de nivel solo con histórico medido, y cualquiera la baja al instante. Límites duros: no compra, no paga, no fija precios, no aprueba crédito, no borra nada, no toca personas. Todo lo que sale de Kenex hacia fuera tiene techo de nivel 1 y remitente humano con nombre.
- **Reparto en escasez** (la regla más citada en demos), por precedencia: compromiso ya firmado > reserva nominal de una persona con autoridad > mínimo declarado por frente > reposición dentro del ciclo > proporcional a venta reportada > rebalanceo por baja rotación > sustitución con stock existente. Todo ajuste humano exige motivo de una lista corta.
- **Regla dura y transversal:** no existe cifra sin moneda y sin tasa fechada.
- 25 comprobaciones automáticas cubren esto (`scripts/comprobar-sistema.py` 14 + `scripts/comprobar-torre.py` 11): rutas, contraste AA, cifras del recorrido guiado, permisos de firma, reglas de negocio huérfanas, moneda, el freno, inventarios, clientes, el mapa y los dos portales.
