/*
 * Sunucu ayarı. Oyunu bir sunucuya/veritabanına bağlamak için YALNIZ bu dosyayı düzenle.
 * Ayrıntılı sözleşme: tasarim/sunucu-sozlesmesi.md   Supabase kurulumu: tasarim/supabase/kurulum.md
 *
 *   tur: 'yerel'     Varsayılan. Hesap ve ilerleme bu tarayıcının localStorage'ında durur.
 *                    file:// ve netlify'da sunucusuz çalışır. GÜVENLİK SAĞLAMAZ (bkz. sözleşme).
 *   tur: 'supabase'  Hesap, ilerleme ve değerlendirmeler Supabase'te durur.
 *                    url:     proje adresi, ör. 'https://abcdxyz.supabase.co' (sonunda eğik çizgi olmasın)
 *                    anahtar: "anon / publishable" herkese açık anahtar. SERVİS ANAHTARINI (service_role,
 *                             secret) BURAYA ASLA YAZMA. Anon anahtar tarayıcıya gider; güvenlik veritabanındaki
 *                             RLS kurallarıyla sağlanır (tasarim/supabase/sema.sql).
 *                    epostaAlani: (isteğe bağlı) kullanıcı adının eşlendiği sahte e-posta alanı, varsayılan
 *                             'oyun.local'. Supabase "e-posta geçersiz" derse kendi alan adını yaz.
 *                    Url/anahtar yer tutucuyken (aşağıdaki gibi) oyun sessizce 'yerel' modda çalışır.
 *   tur: 'rest'      Kendi sunucun. adres: API'nin kök adresi, ör. 'https://api.ornek.com'.
 *
 * Buraya parola ya da servis anahtarı YAZMA. Bu dosya herkese açık gider.
 */
window.SUNUCU_AYAR = {
  tur: 'supabase',                           // yerel moda dönmek için: 'yerel'
  adres: '',                                 // yalnız tur:'rest' için
  url: 'https://ncprzdmaptdahszuowyg.supabase.co',
  anahtar: 'sb_publishable_GgHTztLDJJMH1b_5iweC8Q_MmT8k16T',
  epostaAlani: 'oyun.local'
};
