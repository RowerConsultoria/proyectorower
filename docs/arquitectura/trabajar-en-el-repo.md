# El proyecto, la bitácora, las convenciones y el flujo de trabajo

> Detalle que estaba en `CLAUDE.md`, con sus mismos títulos (24-dic-2026). El estado vigente está en `CLAUDE.md`.

## Qué es este proyecto

Consultoría de **Optimización Organizacional y Adopción de IA** de **UCAB Consultores** para **Grupo Kenex** (holding familiar de distribución de electrónica: Casio —representada— y Cubitt —propia—; opera en VE/PA/CO/CR/GT/US). Contrato en 4 fases: F1 diagnóstico · F2 documentación de procesos y prototipos IA · F3 reestructuración de talento · F4 evaluación/cierre.

**Hito crítico:** presentación formal a la Junta Directiva (vía Lark) — **viernes 24-jul-2026, 11:00 am**.

**Corrección (24-dic-2026):** esa presentación ya pasó. El proyecto trabaja hoy en las Fases 2 y 3.

⚠️ **Contenido confidencial.** Material interno del equipo consultor (PM: Clemencia Abad). No compartir fuera del equipo.


## Bitácora del proyecto (regla obligatoria antes de todo `git push`)

Todo el avance del proyecto —informe, admin, `/sistema`, backend— se registra en **un único archivo**: [`BITACORA.md`](BITACORA.md), en la raíz. Es la única fuente de "cómo va el proyecto"; no crear notas de estado nuevas en otro sitio.

**Antes de publicar en GitHub (`git push`), sin excepción:**
1. Leer `BITACORA.md` **completo**.
2. Revisarlo contra lo que se va a publicar: ¿hay contradicciones, errores o duplicados con entradas previas? Resolverlos ahí mismo.
3. Recién entonces, añadir la entrada nueva **al final**, compacta (unas pocas líneas).

Mantenerla corta es parte de la regla, no cortesía: si crece sin poda deja de leerse completa antes de cada push, y entonces deja de servir. El formato y el criterio de poda están en el propio archivo.


## Convenciones obligatorias (leer antes de editar el informe)

- **"Kenex" con UNA sola "n", SIEMPRE.** Si aparece "Kennex" en insumos nuevos, normalizar. · "Vera Gavizon" (nunca "Vera G.") · "Evelia Manzo".
- Correcciones de dictado por voz: "Kuwait"→Cubitt · "LARQ"→Lark · "ODU"→Odoo · "Raúl"→Rower.
- **Cliente-facing:** despersonalizar hallazgos; NUNCA nóminas paralelas/pagos entre países/sensibilidades fiscales; citas ≤15 palabras; la formalización SIEMPRE como habilitación, nunca como corrección del pasado.
- **⚠️ Lección del srcdoc:** nunca anclar inserciones con `find('<footer>')` ni tags genéricos — el srcdoc del diagrama contiene tags literales. Anclar por strings largos únicos o `rfind` para el final del documento.
- **Flujo de edición del informe:** ediciones vía Python `str.replace` con anclas únicas (verificar `count==1` antes de reemplazar) → validar con HTMLParser tolerante (criterio: stack final `== []`) → verificar por DOM con Playwright (enlaces `#sN` sin romper, diagrama del modal íntegro con sus 6 capas) → commit.
- Paleta: `--navy:#1F3864 --blue:#2E75B6 rojo:#C00000 verde:#2E7D32 ámbar:#B26A00`; fuente Calibri/Segoe. Todo módulo nuevo usa esta identidad.


## Flujo de trabajo

- **Servidor local:** `python -m http.server 8080` desde la raíz (o `scripts/servidor-local.bat`).
- **Publicar el sitio = hacer push a `main`.** El Worker `proyectorower` (assets estáticos, **no** Pages) → **https://proyectorower.rower.workers.dev** está conectado al repo con **Cloudflare Workers Builds**: cada push a `main` lo construye y lo publica solo, en uno o dos minutos. Se ve en GitHub como la comprobación «Workers Builds: proyectorower» del commit (solo corre sobre el último commit de cada push), y se confirma pidiendo al sitio un archivo cambiado. Verificado el 05-oct-2026; corre al menos desde el 30-sep. ⚠️ Por eso **un push a `main` es una publicación**: lo que se sube queda en línea sin otro paso. `npx wrangler deploy` (con `CLOUDFLARE_API_TOKEN` en el `.env`) sigue sirviendo para publicar a mano, pero ya no hace falta. *(Hasta el 05-oct este párrafo decía lo contrario —que el push no publicaba—, y muchas entradas de la bitácora cierran con «el sitio no se redesplegó» cuando en realidad sí se publicó.)*
- ⚠️ **`assets.directory` es `"."`, la raíz del repo.** Workers Builds publica lo que está **en git**; un `wrangler deploy` a mano publica lo que hay **en el disco** de quien lo corre, incluido lo ignorado por git. Lo que no se publica vive en **`.assetsignore`**, y la regla es: si el navegador no lo pide, no se publica. Hasta el 19-sep-2026 ese archivo no existía y en producción respondían 200 `/.git/config`, `/.git/HEAD` y `/CLAUDE.md` — el repositorio entero era descargable desde el sitio, lo que además **deja sin efecto la mitigación pendiente de hacer privado el repo**: hacerlo privado en GitHub no cierra esta copia. Y el despliegue llevaba **roto desde el 18-sep**, cuando `Insumos/Documentación de Lark/` entró al repo con un PDF de 31,6 MiB (el límite de Workers son 25 MiB por archivo): `wrangler deploy` abortaba antes de subir nada, así que el sitio se quedó congelado. ⚠️ `supabase/sesion.js` y `supabase/cliente.js` **sí** se publican — los carga cada página protegida; el resto de `supabase/` no.
- **⚠️ Los guiones de Playwright necesitan credenciales** desde que hay login: `$env:ROWER_CORREO` y `$env:ROWER_CLAVE`. `scripts/sesion_prueba.py` pide el token y lo siembra en `localStorage` con `add_init_script` antes de navegar (`sesion_prueba.pagina(nav, SES, …)` sustituye a `nav.new_page(…)`). Sin credenciales los guiones cortan con código 2 y un mensaje claro, en vez de estrellarse contra la pantalla de acceso. Lo usan `comprobar-sistema.py`, `comprobar-torre.py`, `capturar-torre.py` y `capturar-laminas-sistema.py`.
- ⚠️ **El `fetch` falso de `scripts/comprobar-ficha.ts` debe respetar el `select=`.** No lo hacía, y por eso sus 13 pruebas estuvieron en verde mientras `abrir` devolvía media ficha y el formulario reescribía el resto en blanco. Quitar `proyectar()` reabre un punto ciego del tamaño de un borrado de datos en producción. La misma idea aplica a cualquier doble de PostgREST que se escriba: si no proyecta, no prueba.
- **Comprobaciones antes de commitear:** `python scripts/validar-html.py` valida los HTML del repo (HTMLParser tolerante que excluye el contenido de `srcdoc`); `python scripts/comprobar-sistema.py` y `python scripts/comprobar-torre.py` cubren `/sistema` (ver arriba). Todas salen con código 1 si algo falla. ⚠️ Si añades una comprobación, **rómpela a propósito primero** y confirma que la detecta.
- **Git:** `main` es la default y se publica directo a ella (cuenta `gmontieltoro`, permiso Write — los cambios de settings del repo requieren un admin de la org). Commits atómicos por lote con mensaje descriptivo. Si el usuario pide "no push", commitear en local y esperar autorización — push a `main` publica el sitio. **Antes de todo `git push`: actualizar `BITACORA.md`** — ver regla arriba.
- **Numeración interna del informe:** tras la reestructuración de jul-2026, si se reordena cualquier sección: PRIMERO renumerar con tabla de equivalencias y propagar TODAS las referencias (grep de control al final), DESPUÉS redactar texto nuevo con la numeración nueva. ⚠️ Desde el acordeón del sidenav, los `<h3>` llevan **id derivado de su número** (`sN-M`): al renumerar hay que propagar también esos ids y los `href="#sN-M"`/`data-sub` del menú, o los subpuntos apuntarán al sitio equivocado. Control: cada `data-sub` debe tener un `<h3>` con ese id.


## Equipo (quién pide qué)

Clemencia Abad (PM; redacción cliente-facing, portada, s3/s5/s8/s10) · Gabriel Montiel (técnico: s7/s8/s11/s12, diagrama, sitio) · Jesús Planas (procesos, s6 y mapa) · Vanessa Anderson (talento, s5/s10) · Josué Bonilla (cambio/Maia; dicta por voz — aplicar correcciones de dictado) · Melanieth Aponte (transcripciones).
