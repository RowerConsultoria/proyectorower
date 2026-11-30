-- Video y subtítulos del recorrido del portal. El reproductor firma las URLs
-- con la sesión de quien tiene permiso para consultar el informe.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('recursos-portal', 'recursos-portal', false, 41943040, array['video/mp4','text/vtt'])
on conflict (id) do nothing;

drop policy if exists recorrido_portal_lectura on storage.objects;
create policy recorrido_portal_lectura on storage.objects for select to authenticated
  using (
    bucket_id = 'recursos-portal'
    and name in ('recorrido-proyecto-rower.mp4', 'recorrido-proyecto-rower.vtt')
    and public.tiene_permiso('ver.informe')
  );
