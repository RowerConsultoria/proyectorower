import type Anthropic from "npm:@anthropic-ai/sdk@1.3.0";

const MAX_BYTES = 8 * 1024 * 1024;
const MAX_PETICION = MAX_BYTES + 128 * 1024;
const EXTENSION = /\.(pdf|docx|xlsx|pptx|csv|txt|md|png|jpe?g|webp)$/i;
const BETA = "managed-agents-2026-04-01";
export class ErrorAdjunto extends Error {
  constructor(message: string, readonly status = 400) { super(message); }
}

// Limita también las peticiones sin Content-Length antes de construir el FormData.
export async function leerEnvio(req: Request) {
  if (!req.headers.get("content-type")?.startsWith("multipart/form-data")) {
    return { body: await req.json(), adjuntos: [] as File[] };
  }
  if (!req.body) throw new ErrorAdjunto("Falta el mensaje.");
  let bytes = 0;
  const limitar = new TransformStream<Uint8Array, Uint8Array>({
    transform(chunk, ctrl) {
      bytes += chunk.byteLength;
      if (bytes > MAX_PETICION) throw new ErrorAdjunto("Los adjuntos superan los 8 MB.", 413);
      ctrl.enqueue(chunk);
    },
  });
  const form = await new Response(req.body.pipeThrough(limitar), { headers: req.headers }).formData();
  const body = JSON.parse(String(form.get("mensaje")));
  if (body?.accion !== "enviar") throw new ErrorAdjunto("Solo se adjuntan archivos al enviar un mensaje.");
  const adjuntos = form.getAll("archivo");
  if (!adjuntos.length || adjuntos.length > 3) throw new ErrorAdjunto("Elige entre uno y tres archivos.");
  let total = 0;
  for (const f of adjuntos) {
    if (!(f instanceof File) || !EXTENSION.test(f.name) || !f.size) throw new ErrorAdjunto("Archivo vacío o formato no admitido.");
    total += f.size;
  }
  if (total > MAX_BYTES) throw new ErrorAdjunto("Los adjuntos superan los 8 MB.", 413);
  return { body, adjuntos: adjuntos as File[] };
}

export async function montarAdjuntos(client: Anthropic, sid: string, archivos: File[]) {
  const montados: {id: string; ruta: string}[] = [];
  try {
    for (const archivo of archivos) {
      const nombre = archivo.name.normalize("NFC").replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(-150);
      const ruta = "/" + crypto.randomUUID() + "/" + nombre;
      const original = await client.beta.files.upload({ file: archivo, expires_in_seconds: 3600 });
      try {
        const recurso = await client.beta.sessions.resources.add(sid, { type: "file", file_id: original.id, mount_path: ruta });
        const mp = recurso.mount_path || ruta;
        const rutaFinal = mp.startsWith("/mnt/") ? mp : "/mnt/session/uploads" + (mp.startsWith("/") ? "" : "/") + mp;
        montados.push({ id: recurso.id, ruta: rutaFinal });
      } finally {
        // La sesión ya tiene su propia copia. Si la limpieza falla, el original caduca.
        await client.beta.files.delete(original.id).catch(() => {});
      }
    }
    return montados;
  } catch (error) {
    await Promise.allSettled(montados.map(r => client.beta.sessions.resources.delete(r.id, {session_id: sid})));
    throw error;
  }
}

export async function listarArchivos(client: Anthropic, sid: string) {
  const archivos = [];
  for await (const f of client.beta.files.list({scope_id: sid, betas:[BETA]})) {
    if (f.downloadable !== false) archivos.push({id:f.id, nombre:f.filename, bytes:f.size_bytes});
  }
  return archivos;
}

export async function descargarArchivo(client: Anthropic, sid: string, id: string, cors: Record<string,string>) {
  if (!/^file_[\w-]+$/.test(id)) return new Response(null, {status:404, headers:cors});
  const meta = await client.beta.files.retrieveMetadata(id, {betas:[BETA]});
  if (meta.scope?.id !== sid || meta.scope.type !== "session" || meta.downloadable === false) {
    return new Response(null, {status:404, headers:cors});
  }
  const archivo = await client.beta.files.download(id, {betas:[BETA]});
  return new Response(archivo.body, {headers:{...cors, "Content-Type":"application/octet-stream",
    "Content-Disposition":"attachment; filename*=UTF-8''"+encodeURIComponent(meta.filename), "Cache-Control":"no-store"}});
}
