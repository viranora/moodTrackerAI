# 🤖 AI Günlük Asistanım

> **"Konuşarak Öğren" React Native + AI Stajyer Projesi**

Bu mobil uygulama, kullanıcının girdiği günlük metinleri **Hugging Face** üzerinde çalışan bir yapay zeka modeli ile analiz eder. Duygu analizi sonucuna göre kullanıcıya özel özet ve öneriler sunar. Veri gizliliği ön planda tutularak tüm girdiler cihazda lokal olarak saklanır.

## 🚀 Kullanılan Teknolojiler

| Alan | Teknoloji |
|---|---|
| **Mobil Platform** | React Native CLI (TypeScript) |
| **State Yönetimi** | React Context API |
| **UI Kütüphanesi** | React Native Paper |
| **Veri Saklama** | AsyncStorage (Lokal) |
| **AI Entegrasyonu** | Hugging Face Free Inference API |
| **Navigasyon** | React Navigation (Bottom Tabs) |
| **Ağ İstekleri** | Axios |

## 🧠 AI Modeli ve Çalışma Mantığı

Proje, hibrit bir yapay zeka yaklaşımı benimsemektedir:

1.  **Duygu Analizi (Remote):** Kullanıcı girdisi, Hugging Face Inference API aracılığıyla `cardiffnlp/twitter-roberta-base-sentiment-latest` modeline gönderilir. Model metni **Pozitif**, **Negatif** veya **Nötr** olarak sınıflandırır.
2.  **İçerik Üretimi (Local Logic):** API'den dönen duygu durumuna göre uygulama, `src/context/EntriesContext.tsx` içerisindeki mantıksal katman ile duruma uygun özet ve öneri metinlerini programatik olarak oluşturur.

> **Not:** Bu yöntem, ücretsiz API limitleri dahilinde güvenilir, hızlı ve sürdürülebilir bir AI deneyimi sunar.

## Offline Özellikler

Uygulama offline-first prensibiyle tasarlanmıştır. İnternet bağlantısı olmadığında dahi "Geçmiş" ekranından daha önce analiz edilmiş girdilere erişebilirsiniz. Tüm veriler AsyncStorage üzerinde şifrelenmemiş ham veri olarak cihazda tutulur.

sema..
