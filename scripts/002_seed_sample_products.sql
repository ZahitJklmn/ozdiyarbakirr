-- Insert sample products for each category
INSERT INTO products (name, description, price, category, image_url) VALUES
-- Kebaplar
('Adana Kebap', 'Baharatlı kıyma ile hazırlanan geleneksel Adana kebap', 180.00, 'kebaplar', '/placeholder.svg?height=300&width=400'),
('Urfa Kebap', 'Hafif baharatlı, yumuşacık Urfa kebabı', 180.00, 'kebaplar', '/placeholder.svg?height=300&width=400'),
('Karışık Kebap', 'Adana ve Urfa kebap karışımı', 190.00, 'kebaplar', '/placeholder.svg?height=300&width=400'),

-- Specialler
('Ciğer Kebap', 'Taze dana ciğeri şiş kebap', 160.00, 'specialler', '/placeholder.svg?height=300&width=400'),
('İçli Köfte', 'Bulgurlu, içi kıymalı geleneksel içli köfte', 140.00, 'specialler', '/placeholder.svg?height=300&width=400'),

-- Tavuk Menü
('Tavuk Şiş', 'Marine edilmiş tavuk göğsü şiş', 150.00, 'tavuk-menu', '/placeholder.svg?height=300&width=400'),
('Tavuk Kanat', 'Közde pişmiş baharatlı tavuk kanat', 130.00, 'tavuk-menu', '/placeholder.svg?height=300&width=400'),

-- Pideler
('Kıymalı Pide', 'Baharatlı kıyma ile hazırlanan pide', 120.00, 'pideler', '/placeholder.svg?height=300&width=400'),
('Kaşarlı Pide', 'Bol kaşarlı klasik pide', 110.00, 'pideler', '/placeholder.svg?height=300&width=400'),
('Karışık Pide', 'Kıyma, kaşar ve sucuklu pide', 140.00, 'pideler', '/placeholder.svg?height=300&width=400'),

-- İçecekler
('Ayran', 'Ev yapımı taze ayran', 15.00, 'icecekler', '/placeholder.svg?height=300&width=400'),
('Şalgam', 'Acılı veya acısız şalgam suyu', 20.00, 'icecekler', '/placeholder.svg?height=300&width=400'),
('Kola', 'Soğuk kola', 25.00, 'icecekler', '/placeholder.svg?height=300&width=400'),
('Fanta', 'Soğuk fanta', 25.00, 'icecekler', '/placeholder.svg?height=300&width=400');
