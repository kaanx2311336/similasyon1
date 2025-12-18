FROM node:18-alpine

# Çalışma dizinini oluştur
WORKDIR /app

# Package dosyalarını kopyala ve yükle
COPY package.json ./
RUN npm install

# Tüm proje dosyalarını kopyala
COPY . .

# Portu dışarı aç
EXPOSE 3000

# Uygulamayı başlat
CMD ["npm", "start"]
