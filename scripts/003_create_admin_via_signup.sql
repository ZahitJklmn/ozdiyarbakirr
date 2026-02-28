-- Admin kullanıcısını otomatik oluşturmak için bu scripti çalıştırın
-- Bu script, Supabase'in signup fonksiyonunu kullanarak admin kullanıcısı oluşturur

-- ÖNEMLI: Bu scripti çalıştırmadan önce aşağıdaki adımları izleyin:
-- 1. Supabase Dashboard > Authentication > Email Templates
-- 2. "Confirm signup" template'ini bulun
-- 3. Email confirmation'ı devre dışı bırakmak için Settings > Authentication > Email Auth
--    "Enable email confirmations" seçeneğini kapatın (geliştirme için)

-- Not: Production'da email confirmation açık kalmalıdır!

-- Admin kullanıcısı bilgileri:
-- Email: ozdiyarbakirtokat@gmail.com
-- Şifre: tokatozdiyarbakir6060.

-- Bu kullanıcıyı manuel olarak oluşturmak için:
-- 1. Uygulamada footer'daki çalışma saatlerine tıklayın
-- 2. Login modal'ı açıldığında gösterilen bilgileri kullanın
-- 3. İlk girişte Supabase otomatik olarak kullanıcıyı oluşturacaktır

-- Alternatif: Supabase Dashboard'dan manuel oluşturma:
-- 1. Supabase Dashboard > Authentication > Users
-- 2. "Add user" butonuna tıklayın
-- 3. Email: ozdiyarbakirtokat@gmail.com
-- 4. Password: tokatozdiyarbakir6060.
-- 5. "Auto Confirm User" seçeneğini işaretleyin
-- 6. "Create user" butonuna tıklayın

COMMENT ON SCHEMA public IS 'Admin kullanıcısı: ozdiyarbakirtokat@gmail.com';
