-- Faz 4 son güvenlik kontrolü. Bu dosya yalnızca okur.
-- INSERT, UPDATE, DELETE, GRANT, politika veya tablo değişikliği içermez.
-- Supabase SQL Editor'da, migration'dan önce çalıştırın.
-- Uygulama bu dosyayı çalıştırmaz. Canlı veritabanında bu oturumda çalıştırılmamıştır.
--
-- 1. sorgu sıfır satır dönerse yardımcı yoktur. Durun.
-- Migration'ı uygulamayın ve operation kontrolü olmayan bir SELECT politikası yazmayın.

-- 1. Yardımcı fonksiyonun varlığı ve imzası
select
  to_regprocedure('storage.allow_only_operation(text)') as allow_only_operation,
  to_regprocedure('storage.operation()') as storage_operation,
  p.prosecdef as security_definer,
  p.provolatile as volatility
from pg_proc as p
where p.oid = to_regprocedure('storage.allow_only_operation(text)');

-- 2. Anonimin yardımcıyı çağırabildiği ve işlem adı yokken sonucun false olduğu.
-- 1. sorgu sıfır satır döndüyse bu sorguyu çalıştırmayın.
select
  has_function_privilege('anon', 'storage.allow_only_operation(text)', 'execute') as anon_can_execute,
  storage.allow_only_operation('storage.object.get_authenticated') as matches_without_storage_operation;

-- 3. Yazı ve storage RLS durumu
select
  n.nspname as schema_name,
  c.relname as table_name,
  c.relrowsecurity as rls_enabled,
  c.relforcerowsecurity as rls_forced
from pg_class as c
join pg_namespace as n on n.oid = c.relnamespace
where (n.nspname = 'public' and c.relname = 'articles')
   or (n.nspname = 'storage' and c.relname in ('objects', 'buckets'));

-- 4. Mevcut politikalar. Migration sonrası article_images_admin_* ve is_admin()
-- politikalarının adları ve qual değerleri bu sonuçla aynı kalmalıdır.
select
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd,
  qual,
  with_check
from pg_policies
where (schemaname = 'public' and tablename = 'articles')
   or (schemaname = 'storage' and tablename = 'objects')
order by schemaname, tablename, policyname;

-- 5. Anonim veya public yazma politikası.
-- articles ve storage.objects için sıfır satır beklenir.
select
  schemaname,
  tablename,
  policyname,
  permissive,
  roles,
  cmd
from pg_policies
where roles && array['anon', 'public']::name[]
  and cmd in ('INSERT', 'UPDATE', 'DELETE', 'ALL')
  and (
    (schemaname = 'public' and tablename = 'articles')
    or (schemaname = 'storage' and tablename = 'objects')
  );

-- 6. Anonimin etkin tablo yetkileri. Public grant'ları da kapsar.
-- INSERT, UPDATE veya DELETE true ise 3. sorguda RLS açık olmalı
-- ve 5. sorgu sıfır satır dönmelidir. Politika yokken RLS yazmayı durdurur.
select
  has_table_privilege('anon', 'public.articles', 'SELECT') as articles_select,
  has_table_privilege('anon', 'public.articles', 'INSERT') as articles_insert,
  has_table_privilege('anon', 'public.articles', 'UPDATE') as articles_update,
  has_table_privilege('anon', 'public.articles', 'DELETE') as articles_delete,
  has_table_privilege('anon', 'storage.objects', 'SELECT') as objects_select,
  has_table_privilege('anon', 'storage.objects', 'INSERT') as objects_insert,
  has_table_privilege('anon', 'storage.objects', 'UPDATE') as objects_update,
  has_table_privilege('anon', 'storage.objects', 'DELETE') as objects_delete;

-- 7. article-images private kalmalı. public = false beklenir.
select
  id,
  name,
  public
from storage.buckets
where id = 'article-images'
   or name = 'article-images';
