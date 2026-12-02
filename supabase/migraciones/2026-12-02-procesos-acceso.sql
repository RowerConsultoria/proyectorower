-- ============================================================
-- 2026-12-02 · Acceso granular a procesos de Fase 2 (por usuario y por rol)
-- ------------------------------------------------------------
-- Por defecto (sin fila o restringido = false) la cuenta ve TODOS los procesos
-- del manual (compatible con todas las cuentas existentes).
-- Cuando restringido = true, la cuenta solo ve los códigos listados en `procesos`.
-- Precedencia: fila propia en `procesos_acceso` manda sobre `roles_procesos_acceso`.
-- ============================================================

create table if not exists public.procesos_acceso (
  perfil_id       uuid primary key references public.perfiles(id) on delete cascade,
  restringido     boolean not null default false,
  procesos        text[] not null default '{}',
  actualizado_por uuid references auth.users(id),
  actualizado_en  timestamptz not null default now()
);

create table if not exists public.roles_procesos_acceso (
  rol             text primary key references public.roles(clave) on delete cascade,
  restringido     boolean not null default false,
  procesos        text[] not null default '{}',
  actualizado_por uuid references auth.users(id),
  actualizado_en  timestamptz not null default now()
);

alter table public.procesos_acceso enable row level security;
alter table public.roles_procesos_acceso enable row level security;

drop policy if exists procesos_acceso_lectura on public.procesos_acceso;
create policy procesos_acceso_lectura on public.procesos_acceso
  for select to authenticated
  using (
    perfil_id = auth.uid()
    or public.tiene_permiso('admin.usuarios')
    or public.tiene_permiso('admin.roles')
  );

drop policy if exists procesos_acceso_escritura on public.procesos_acceso;
create policy procesos_acceso_escritura on public.procesos_acceso
  for all to authenticated
  using (public.tiene_permiso('admin.usuarios') or public.tiene_permiso('admin.roles'))
  with check (public.tiene_permiso('admin.usuarios') or public.tiene_permiso('admin.roles'));

drop policy if exists roles_procesos_acceso_lectura on public.roles_procesos_acceso;
create policy roles_procesos_acceso_lectura on public.roles_procesos_acceso
  for select to authenticated
  using (true);

drop policy if exists roles_procesos_acceso_escritura on public.roles_procesos_acceso;
create policy roles_procesos_acceso_escritura on public.roles_procesos_acceso
  for all to authenticated
  using (public.tiene_permiso('admin.roles') or public.tiene_permiso('admin.usuarios'))
  with check (public.tiene_permiso('admin.roles') or public.tiene_permiso('admin.usuarios'));

create or replace function public.puede_ver_proceso(p_codigo text)
returns boolean
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  pf   record;
  pa   record;
  rpa  record;
begin
  if auth.uid() is null then return false; end if;
  select id, rol, activo into pf from public.perfiles where id = auth.uid();
  if pf.id is null or not pf.activo then return false; end if;
  if not public.tiene_permiso('ver.informe') then return false; end if;

  select restringido, procesos into pa from public.procesos_acceso where perfil_id = pf.id;
  if found then
    if not pa.restringido then return true; end if;
    return p_codigo = any(coalesce(pa.procesos, '{}'::text[]));
  end if;

  select restringido, procesos into rpa from public.roles_procesos_acceso where rol = pf.rol;
  if found and rpa.restringido then
    return p_codigo = any(coalesce(rpa.procesos, '{}'::text[]));
  end if;

  return true;
end;
$$;

revoke all on function public.puede_ver_proceso(text) from anon;

create or replace function public.mi_acceso()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  pf         record;
  perms      jsonb;
  pa         record;
  rpa        record;
  proc_rest  boolean := false;
  proc_perm  jsonb := null;
begin
  select p.id, p.correo, p.nombre, p.rol, p.activo, r.nombre as rol_nombre
    into pf
    from public.perfiles p
    left join public.roles r on r.clave = p.rol
   where p.id = auth.uid();

  if pf.id is null then
    return jsonb_build_object(
      'existe', false, 'activo', false, 'permisos', '[]'::jsonb,
      'procesos_restringidos', false, 'procesos_permitidos', null
    );
  end if;

  if pf.activo then
    select coalesce(jsonb_agg(rp.permiso order by rp.permiso), '[]'::jsonb)
      into perms
      from public.roles_permisos rp
     where rp.rol = pf.rol;

    select restringido, procesos into pa
      from public.procesos_acceso
     where perfil_id = pf.id;

    if found then
      proc_rest := pa.restringido;
      if pa.restringido then
        proc_perm := to_jsonb(coalesce(pa.procesos, '{}'::text[]));
      end if;
    else
      select restringido, procesos into rpa
        from public.roles_procesos_acceso
       where rol = pf.rol;
      if found and rpa.restringido then
        proc_rest := true;
        proc_perm := to_jsonb(coalesce(rpa.procesos, '{}'::text[]));
      end if;
    end if;
  else
    perms := '[]'::jsonb;
  end if;

  return jsonb_build_object(
    'existe', true, 'id', pf.id, 'correo', pf.correo, 'nombre', pf.nombre,
    'rol', pf.rol, 'rol_nombre', pf.rol_nombre, 'activo', pf.activo,
    'permisos', perms,
    'procesos_restringidos', proc_rest,
    'procesos_permitidos', proc_perm
  );
end;
$$;

revoke all on function public.mi_acceso() from anon;
