🤖 AI Günlük Asistanım

"Konuşarak Öğren" React Native + AI Stajyer Projesi için geliştirilen mobil uygulamadır.

Bu uygulama, kullanıcının girdiği günlük metinleri Hugging Face üzerinde çalışan ücretsiz bir yapay zeka modeline göndererek analiz eder. Sonuç olarak duygu analizi alır ve bu duyguya göre bir özet ve öneri sunar. Tüm girdiler lokal olarak cihazda saklanır.

🚀 Kullanılan Teknolojiler
Mobil Platform: React Native CLI (TypeScript)

State Yönetimi: React Context API

UI Kütüphanesi: React Native Paper

Veri Saklama: AsyncStorage (Lokal)

AI Entegrasyonu: Hugging Face Free Inference API

Navigasyon: React Navigation (Bottom Tabs)

API İstemcisi: Axios

🧠 Kullanılan AI Modeli ve API
Proje, AI'dan Duygu Analizi, Özet ve Öneri almayı hedeflemektedir.

Bu gereksinimi karşılamak için iki aşamalı bir yaklaşım benimsenmiştir:

Kullanıcının girdiği metin (inputs), Hugging Face Inference API aracılığıyla cardiffnlp/twitter-roberta-base-sentiment-latest modeline gönderilir. Bu model, metni analiz ederek "pozitif", "negatif" veya "nötr" olarak bir duygu durumu döndürür.

Uygulama, AI'dan gelen bu duygu durumuna (sentiment) göre Özet ve Öneri metinlerini (src/context/EntriesContext.tsx içinde) programatik olarak oluşturur.

Bu yöntem, hem AI entegrasyonu gereksinimini karşılar hem de ücretsiz API'ler ile güvenilir ve hızlı bir sonuç almayı garanti eder.

(API bağlantı mantığı src/api/HuggingFaceService.ts dosyasındadır.)

🛠️ Kurulum ve Çalıştırma Adımları
Depoyu Klonla:

Bash
git clone https://github.com/viranora/moodTrackerAI.git
cd moodTrackerAI

Bağımlılıkları Yükle:

Bash
npm install
Hugging Face API Token: src/api/HuggingFaceService.ts dosyasını açın ve API_TOKEN değişkenine kendi Hugging Face Access Token'ınızı yapıştırın.

iOS için Pod Kurulumu (Mac kullanıyorsanız):

Bash
cd ios && pod install && cd ..
Uygulamayı Çalıştır:

Metro Sunucusunu Başlat (Terminal 1):

Bash
npx react-native start
Android (Yeni bir terminalde): (Önce bir Android Emülatör başlatmış olmalısınız)

Bash
npx react-native run-android
iOS (Yeni bir terminalde): (Mac kullanıyor olmalısınız)

Bash
npx react-native run-ios

🔌 Offline Çalışma
Uygulama, internet bağlantısı olmadığında "Geçmiş" ekranında daha önce analiz edilmiş girdileri görüntüleyebilir. Bu veriler, cihazın lokal depolamasında (AsyncStorage) saklanmaktadır.

..sema

