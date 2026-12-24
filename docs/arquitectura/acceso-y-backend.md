# Acceso, roles y permisos, Supabase y el informe como dato

> Detalle que estaba en `CLAUDE.md`, con sus mismos títulos (24-dic-2026). El estado vigente está en `CLAUDE.md`.

## Arquitectura del aplicativo

El **recorrido del portal** en `informe/recorrido/` usa el guardia `ver.informe`. El MP4 y sus subtítulos WebVTT se guardan en el bucket privado `recursos-portal`. La migración `2026-11-30-recorrido-portal.sql` permite firmar enlaces temporales para el reproductor con el mismo permiso.

Dos secciones, ambas accesibles desde el portal raíz (`index.html`) **y las dos detrás del login**:


### 🔑 Acceso (Supabase Auth) — activado el 04-ago-2026
`acceso/index.html` es la única puerta. El portal raíz manda sus tres tarjetas —Fase 1, Fase 2 y el panel— a `acceso/?destino=<ruta>`; al entrar reenvía al destino, y si ya hay sesión el portal pone los enlaces directos y ofrece «Cerrar sesión».

**Corrección (24-dic-2026):** el portal ya no tiene tres tarjetas. Hoy enlaza el recorrido, el informe de Fase 1, tres entradas de Fase 2, dos de Fase 3 y el panel, todas por `acceso/?destino=`.
- **`supabase/sesion.js` es el guardia y la fuente única de la lógica de acceso.** Va en el `<head>` de cada página protegida como script **bloqueante** con `data-proteger` — así rebota a `/acceso/` *antes* de pintar nada. Sin el atributo solo expone la API (`rowerSesion.usuario()/token()/tokenVivo()/salir()`), que es como lo cargan el portal y la propia pantalla de acceso. **No depende de `supabase-js`**: lee el registro `sb-<ref>-auth-token` de localStorage (acepta JSON plano y `base64-…`) y renueva el token por `fetch` cuando falta poco. Deriva la raíz del sitio de su propio `src`, así que sirve a 1, 2 o 3 niveles de profundidad, en localhost y en el dominio publicado.
- **Protegidas:** los 7 HTML de `informe/fase1/`, `informe/fase3/descripciones-cargo.html` y los de `informe/fase2/` —el manual, `arquitectura-ia.html`, `presentacion-validacion.html`, `instructivo-validacion.html` y `estructura-funcionamiento.html`— (`data-permiso="ver.informe"`), los 4 de `sistema/` (`ver.sistema`) y `admin/index.html` (`admin.entrar`). Al añadir una página nueva bajo esas ramas hay que insertarle el guardia con su permiso — si no, queda abierta.
  - **Corrección (24-dic-2026):** la lista creció. También están protegidas con `ver.informe` `informe/recorrido/index.html` y, en `informe/fase2/`, `ia/documento.html`, `red-mercadeo.html` y `talleres-ia.html`. Sin guardia solo quedan el portal raíz, `acceso/` y la ficha pública `actualizacion-perfil/`.
- ⚠️ **Es una puerta de aplicación, no de servidor:** el HTML se sirve como archivo estático, así que quien conozca la URL exacta puede descargar el documento sin sesión. Lo que el login sí cierra de verdad es **todo el dato** (Supabase: RLS por permiso + Edge Functions con JWT). Para cerrar también los archivos haría falta gating en el borde (Cloudflare Access o un Worker que valide el JWT antes de servir el asset).


### 🔑 Roles y permisos (04-ago-2026)
Cuatro roles semilla —**Administrador · Consultor · Junta · Sin accesos**— y **diez permisos** en tres grupos (`ver.*` para el front, `admin.*` para los módulos, y los dos delicados del gobierno del acceso). Se administran desde el panel: módulo **Usuarios** (altas, claves, rol, baja) y módulo **Roles y permisos** (matriz rol × permiso, editable casilla por casilla).

**Corrección (24-dic-2026):** el catálogo `permisos` de `supabase/schema.sql` tiene hoy trece: se sumaron `admin.personal`, `admin.fichas` y `admin.validacion`.
- **El rol NO vive en `user_metadata`** — eso lo puede editar el propio usuario con su sesión y se ascendería solo. Vive en `public.perfiles`, que solo escribe la Edge Function `usuarios` con la clave de servicio. Un trigger en `auth.users` crea el perfil de toda cuenta nueva en el rol `pendiente` (cero permisos), así que una cuenta creada desde el Dashboard tampoco entra sin que alguien le dé rol.
- **Las mismas claves se comprueban en los tres sitios**, y el único que manda es el tercero: el menú del panel oculta lo que no puedes usar · el guardia rebota la página · **`public.tiene_permiso(clave)` en las políticas de RLS** cierra el dato. `permisos` es un catálogo acoplado al código (añadir una fila no crea un permiso que nadie comprueba): se edita en `schema.sql`, no en pantalla.
- **`mi_acceso()`** es la RPC que devuelve rol + permisos de quien pregunta; el navegador la cachea en `localStorage` bajo `rower.acceso`. Esa caché es de interfaz: se revalida al entrar y de fondo en cada carga.
- **Nadie puede dejarse fuera:** el rol `admin` no puede perder `admin.usuarios`/`admin.roles` (trigger `proteger_gobierno`, y la casilla sale fija en la matriz), los roles de sistema no se borran, y la Edge Function rechaza desactivar o eliminar la última cuenta que gobierna el acceso.
- **⚠️ `activo=false` no revoca el token de Auth** (Supabase no sabe de nuestro flag): lo que cierra una baja es `tiene_permiso`, que exige `pf.activo`, más el guardia. Verificado: una cuenta de baja recibe token y no ve ni una fila ni una página.
- Al tocar la matriz del propio rol, el panel refresca su perfil y repinta el menú sin recargar.


### 🗄️ Backend — Supabase (proyecto `kmhwqybqrcjhjeywjgxj`, "Rower Project")
- Tablas: `secciones`, `comentarios`, `riesgos`, `entrevistas` (+ col. `dialogo` = texto limpio extraído del JSON del transcriptor), `archivos`, `eventos`, `conocimiento` (síntesis del corpus), `fragmentos` (chunks FTS español + RPC `buscar_fragmentos`) · Bucket: `insumos` · Edge Functions: `extraer-entrevista` y `asistente` (ambas `claude-opus-4-8`; la API key de Anthropic vive como secreto `ANTHROPIC_API_KEY` de Supabase — NUNCA en el repo ni en el cliente).
- `supabase/schema.sql` es la fuente idempotente de todo el esquema. `supabase/cliente.js` tiene la URL + clave publishable (pública por diseño).
- **🔒 Acceso anónimo cerrado (04-ago-2026).** Toda política —lectura incluida— exige `authenticated`: con la clave publishable no se ve ni una fila, ni en las tablas ni en el bucket. Se borraron las cinco `*_escritura_anon` y `insumos_anon`; **no reabrirlas**. `asistente` y `extraer-entrevista` se despliegan **con** verify_jwt; `indexar` sigue con `--no-verify-jwt` a propósito (la llama Postgres) y se cierra en su propio código.
- **`supabase/functions/_shared/acceso.ts`** es la puerta común de las funciones: acepta la credencial interna (`ROWER_CLAVE_INTERNA`) o un JWT de sesión validado contra `/auth/v1/user`. Doble capa: aunque alguien redespliegue con `--no-verify-jwt`, la función sigue cerrada.
- **🔑 El trigger de indexado ya no lleva la clave en `schema.sql`**: `disparar_indexado()` la lee de **Supabase Vault** (`clave_servicio`), que debe valer lo mismo que el secreto `ROWER_CLAVE_INTERNA`. Si se repone una hay que reponer la otra, o el indexado deja de dispararse (avisa con `raise warning` y la fila queda para el backfill `{"todo":true}`).


### 📊 El informe como dato consultable (§12 y §13 del esquema, 02-sep-2026)
Lo que el informe tenía estructurado en sus **68 tablas HTML** vive también como filas de Postgres, para que una pregunta de negocio se resuelva con SQL en vez de con búsqueda de texto. **Fue una necesidad medida:** el 95,6 % del índice de `fragmentos` son transcripciones crudas y solo el 0,7 % viene del repo, así que preguntar por «cuellos de botella» devolvía diálogo de entrevista —y falsos positivos que invierten el sentido: en la 6.1 el cuello de botella es un control sano *deliberado*, y en la T47 es el nombre de un procedimiento propuesto—.
- **§12 (hallazgo):** `fricciones` (12, con referencia de origen) · `practicas_buenas` (7) · `hallazgos` + `hallazgo_factores` (21 con criticidad) · `dependencias_criticas` (12) · `brechas_rrhh` (13) · `procesos_sin_sistema` (23) · `vicios_flujo` (38) · `sistemas_por_pais` (42) · `decisiones_junta` (12) · `quick_wins` (2) · el árbol `macroprocesos`/`procesos`/`procedimientos` (22/104/259) · `cruces_procesos` (27) · `informe_estructura` (82) · `catalogo_datos`.
- **§13 (propuesta):** `ia_niveles`/`ia_nivel_hace`/`ia_agentes`/`ia_raices`/`ia_bajadas`/`ia_vias`/`ia_cedazo_criterios` (la torre) y `proto_reglas`/`proto_acciones`/`proto_escalera` (el prototipo). Todo rotulado como propuesta: **no mezclar con §12**, que es lo que la evidencia sostiene.
- **`v_cuellos_de_botella`** (98 filas) une las cinco fuentes de fricción con su trazabilidad — es el punto de entrada para esa pregunta. Lleva `security_invoker`, sin él saltaría la RLS.
- **`catalogo_datos`** es la guía de la base para quien la consulta: qué hay en cada tabla, cuándo usarla y qué no confundir. Sin ella un modelo se zambulle en `fragmentos` y responde con conversación.
- **RLS:** lectura con `ver.informe` (el permiso que ya tiene el rol **Junta**), escritura con `admin.informe`. No se añadió ningún permiso nuevo — el catálogo `permisos` está acoplado al código.
- **Recargar = `python scripts/cargar-informe.py`.** El repo sigue mandando: el guion no inventa dato, solo proyecta a filas lo que ya está en el informe, en el mapa y en los `.js` de datos (extractores `_extraer_informe.py`, `_extraer_mapa.js`, `_extraer_ia.js`; el JSON derivado queda en `scripts/datos/`). Borra y recarga en una transacción, así que es seguro repetirlo.
- ⚠️ **Las cifras de `sistema/datos/*.js` NO se cargan a propósito**: el propio archivo las rotula «CIFRAS DE PROTOTIPO». Sentarlas junto al dato real invitaría a preguntar «¿cuánto vendimos?» y recibir un número inventado con cara de dato.
- ⚠️ **`secciones` no es la estructura del informe**: es la tabla de *seguimiento editorial* (estado y responsable por sección) y su contenido quedó en la numeración de julio. La estructura vigente está en `informe_estructura`; re-indexar `secciones` es decisión del equipo.
