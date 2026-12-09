-- Yayımlanmış görselin anonim doğrudan indirilmesi.
-- Önceki migration uygulandıktan sonra, Supabase SQL Editor'da bir kez çalıştırın.
-- Uygulama bu SQL'i çalıştırmaz. Canlı veritabanında otomatik çalıştırılmamıştır.
--
-- Gözlem: dosya duruyor, published_article_references_image aynı yol için true
-- dönüyor, yönetici indirmesi 200. Anonim GET ise 400 NoSuchKey. Storage, SELECT
-- politikası satırı elediğinde eksik dosyayla aynı kodu döndürür.
-- storage.allow_only_operation, security invoker olan storage.operation()
-- fonksiyonunu okur. Anonim rolün bu iç fonksiyonu çalıştırma izni yoksa politika
-- kapanır. İşlem adı depolama sürümüne göre storage.object.get_authenticated,
-- object.get_authenticated veya nesne bilgisi (info/head) olabilir.
--
-- İzin yalnızca bu doğrudan indirme işlemlerine verilir.
-- Listeleme, signed URL, public URL, yükleme ve silme açılmaz.
-- Yönetici politikaları ve bucket görünürlüğü değişmez.
-- storage.operation() yoksa dosya durur; kontrolsüz SELECT yazılmaz.

do $guard$
begin
  if to_regprocedure('storage.allow_only_operation(text)') is null
     or to_regprocedure('storage.operation()') is null then
    raise exception using
      errcode = '42883',
      message = 'storage.allow_only_operation(text) veya storage.operation() bu projede yok.',
      hint = 'article-images için operation kontrolü olmayan bir anonim SELECT politikası oluşturmayın.';
  end if;
end
$guard$;

grant execute on function storage.operation() to anon;

drop policy if exists article_images_anon_select_published on storage.objects;
create policy article_images_anon_select_published
on storage.objects
for select
to anon
using (
  bucket_id = 'article-images'
  and public.published_article_references_image(name)
  and (
    storage.allow_only_operation('storage.object.get_authenticated')
    or storage.allow_only_operation('object.get_authenticated')
    or storage.allow_only_operation('storage.object.get_authenticated_info')
    or storage.allow_only_operation('object.get_authenticated_info')
    or storage.allow_only_operation('object.head_authenticated_info')
  )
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
    public.published_article_references_image(name)
    and (
      storage.allow_only_operation('storage.object.get_authenticated')
      or storage.allow_only_operation('object.get_authenticated')
      or storage.allow_only_operation('storage.object.get_authenticated_info')
      or storage.allow_only_operation('object.get_authenticated_info')
      or storage.allow_only_operation('object.head_authenticated_info')
    )
  )
);

comment on policy article_images_anon_select_published on storage.objects is
  'Anonim rol, yayımlanmış bir yazının referans verdiği article-images dosyasını yalnızca doğrudan indirebilir.';

comment on policy article_images_anon_restrict_published on storage.objects is
  'Anonim rol article-images içinde listeleyemez, signed URL üretemez ve referanssız veya taslak dosyayı seçemez.';
