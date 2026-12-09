-- Faz 4: yayımlanmış yazıları ve yalnızca onların referans verdiği görselleri anonim okumaya açar.
-- Bu dosyayı Supabase SQL Editor'da, proje sahibi yetkisiyle inceleyip bir kez çalıştırın.
-- Uygulama bu SQL'i kendisi çalıştırmaz. Canlı veritabanında otomatik çalıştırılmamıştır.
--
-- Dokunulmayanlar:
-- - public.is_admin() yeniden yazılmaz.
-- - Yönetici yazı politikaları silinmez ve değiştirilmez.
-- - storage.objects üzerindeki article_images_admin_* politikaları değiştirilmez.
-- - article-images bucket public yapılmaz.
-- - Mevcut yazı kayıtları güncellenmez veya silinmez.
-- - Anonim rolüne INSERT, UPDATE veya DELETE verilmez.
--
-- Görsel izni klasör UUID'sine bakmaz. Kapak yolu veya Tiptap image node'undaki
-- storagePath, status = 'published' ve published_at <= now() olan bir satırda
-- birebir geçmelidir. İleri tarihli ve yayın tarihi boş satırlar anonim değildir.
--
-- Anonim Storage SELECT izni yalnızca storage.object.get_authenticated işlemine
-- verilir. Listeleme, signed URL ve diğer Storage işlemleri bu politikayla açılmaz.
-- storage.allow_only_operation(text) yoksa dosya burada durur. Yardımcı olmadan
-- daha geniş bir SELECT politikası oluşturulmaz.

do $guard$
begin
  if to_regprocedure('storage.allow_only_operation(text)') is null then
    raise exception using
      errcode = '42883',
      message = 'storage.allow_only_operation(text) bu projede yok.',
      hint = 'article-images için operation kontrolü olmayan bir anonim SELECT politikası oluşturmayın.';
  end if;
end
$guard$;

grant execute on function storage.allow_only_operation(text) to anon;

alter table public.articles enable row level security;

drop policy if exists articles_anon_select_published on public.articles;
create policy articles_anon_select_published
on public.articles
for select
to anon
using (status = 'published' and published_at <= now());

drop policy if exists articles_anon_restrict_published on public.articles;
create policy articles_anon_restrict_published
on public.articles
as restrictive
for select
to anon
using (status = 'published' and published_at <= now());

create or replace function public.article_content_references_image(content jsonb, image_path text)
returns boolean
language sql
immutable
set search_path = public
as $$
  select exists (
    select 1
    from jsonb_path_query(
      coalesce(content, '{}'::jsonb),
      '$.** ? (@.type == "image")'
    ) as image_node
    where image_node #>> '{attrs,storagePath}' = image_path
  );
$$;

create or replace function public.published_article_references_image(image_path text)
returns boolean
language sql
stable
security invoker
set search_path = public
as $$
  select exists (
    select 1
    from public.articles as article
    where article.status = 'published'
      and article.published_at <= now()
      and image_path ~ '^articles/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(webp|png|jpg)$'
      and (
        article.cover_image_path = image_path
        or public.article_content_references_image(article.content, image_path)
      )
  );
$$;

revoke all on function public.article_content_references_image(jsonb, text) from public;
revoke all on function public.published_article_references_image(text) from public;
grant execute on function public.article_content_references_image(jsonb, text) to anon;
grant execute on function public.published_article_references_image(text) to anon;

drop policy if exists article_images_anon_select_published on storage.objects;
create policy article_images_anon_select_published
on storage.objects
for select
to anon
using (
  bucket_id = 'article-images'
  and storage.allow_only_operation('storage.object.get_authenticated')
  and public.published_article_references_image(name)
);

drop policy if exists article_images_anon_restrict_published on storage.objects;
create policy article_images_anon_restrict_published
on storage.objects
as restrictive
for select
to anon
using (
  bucket_id is distinct from 'article-images'
  or (
    storage.allow_only_operation('storage.object.get_authenticated')
    and public.published_article_references_image(name)
  )
);

comment on policy articles_anon_select_published on public.articles is
  'Anonim rol yalnızca yayımlanmış yazıları seçebilir.';

comment on policy articles_anon_restrict_published on public.articles is
  'Anonim rol için başka bir izin politikası olsa bile taslak satırlar seçilemez.';

comment on policy article_images_anon_select_published on storage.objects is
  'Anonim rol, yayımlanmış bir yazının referans verdiği article-images dosyasını yalnızca doğrudan indirebilir.';

comment on policy article_images_anon_restrict_published on storage.objects is
  'Anonim rol article-images içinde listeleyemez, signed URL üretemez ve referanssız veya taslak dosyayı seçemez.';
