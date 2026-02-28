-- Admin kullanıcısı oluştur
-- NOT: Bu script çalıştırıldıktan sonra admin kullanıcısının email'ini onaylaması gerekiyor
-- Email onayı için Supabase Dashboard > Authentication > Users bölümünden 
-- ozdiyarbakirtokat@gmail.com kullanıcısını bulup "Confirm email" butonuna tıklayın

-- Eğer kullanıcı zaten mevcutsa hata vermemesi için önce kontrol et
DO $$
BEGIN
  -- Admin kullanıcısının var olup olmadığını kontrol et
  IF NOT EXISTS (
    SELECT 1 FROM auth.users WHERE email = 'ozdiyarbakirtokat@gmail.com'
  ) THEN
    -- Admin kullanıcısını oluştur
    -- NOT: Supabase UI'dan manuel olarak oluşturulmalı veya signup endpoint'i kullanılmalı
    -- Bu script sadece bilgilendirme amaçlıdır
    RAISE NOTICE 'Admin kullanıcısı oluşturulmalı: ozdiyarbakirtokat@gmail.com';
    RAISE NOTICE 'Şifre: tokatozdiyarbakir6060.';
    RAISE NOTICE 'Lütfen uygulamaya giriş yapın veya Supabase Dashboard kullanın';
  ELSE
    RAISE NOTICE 'Admin kullanıcısı zaten mevcut';
  END IF;
END $$;

-- Admin kullanıcısı için yorum
COMMENT ON TABLE products IS 'Admin kullanıcısı: ozdiyarbakirtokat@gmail.com - RLS politikaları bu email ile kontrol edilir';
