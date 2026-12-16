---
title: Perlukah anda sekat perangkak AI di laman web?
description: Perangkak AI mana yang patut dibenarkan atau disekat dalam robots.txt, kesan menyekat GPTBot atau Google-Extended, dan pilihan keluar AI Search Console.
topic: web-development
type: guide
pubDate: 2026-12-30T01:00:00.000Z
draft: true
cover: /images/articles/block-ai-crawlers-robots-txt.jpg
coverAlt: Komputer riba dengan editor kod gelap terbuka, cawan kopi dan buku nota di atas meja.
coverCredit: Daniil Komov di Pexels
summary:
  - Kebanyakan laman perniagaan patut membenarkan perangkak carian supaya Google dan carian ChatGPT boleh memaparkannya. Perangkak latihan ialah pilihan yang berasingan.
  - OpenAI menyatakan tetapan OAI-SearchBot (carian) dan GPTBot (latihan) adalah berasingan. Menyekat GPTBot tidak mengeluarkan anda daripada carian ChatGPT.
  - Google-Extended mengawal latihan Gemini dan grounding dalam aplikasi Gemini. Ia tidak menjejaskan kemasukan dalam Google Search atau AI Overviews.
  - Sejak 31 Ogos 2026, setiap harta Search Console boleh mengaktifkan tetapan yang mengeluarkan laman daripada AI Overviews, AI Mode dan ciri AI Discover, termasuk pautan.
  - Cloudflare bertanya kepada domain baharu sejak Julai 2025 sama ada mahu membenarkan perangkak AI. Semak tetapan anda, kerana sekatan lalai mungkin bukan pilihan anda.
sources:
  - title: Overview of OpenAI crawlers (OpenAI, disemak 16 Disember 2026)
    url: https://developers.openai.com/api/docs/bots
  - title: What opting out of Google's AI search features means now (Search Engine Journal, 1 Ogos 2026)
    url: https://www.searchenginejournal.com/what-opting-out-of-googles-ai-search-features-means-now/584321/
  - title: Search generative AI control (Search Console Help, disemak 16 Disember 2026)
    url: https://support.google.com/webmasters/answer/16908024?hl=en
  - title: AI features and your website (Google Search Central, dikemas kini 2 Disember 2026)
    url: https://developers.google.com/search/docs/appearance/ai-features
  - title: Our approach to website controls for Search AI features (Google, 28 Januari 2026)
    url: https://blog.google/products-and-platforms/products/search/search-ai-features-controls/
  - title: Cloudflare just changed how AI crawlers scrape the internet at large (Cloudflare, 1 Julai 2025)
    url: https://cloudflare.com/press-releases/2025/cloudflare-just-changed-how-ai-crawlers-scrape-the-internet-at-large
faq:
  - question: Adakah menyekat GPTBot akan mengeluarkan laman saya daripada ChatGPT?
    answer: Tidak daripada carian ChatGPT, menurut OpenAI. GPTBot mengumpul kandungan yang mungkin digunakan untuk melatih model, manakala OAI-SearchBot menentukan sama ada laman anda boleh muncul dalam jawapan carian ChatGPT. OpenAI menyatakan setiap tetapan adalah berasingan.
  - question: Adakah menyekat Google-Extended mengeluarkan saya daripada AI Overviews?
    answer: Tidak. Google-Extended mengawal latihan model Gemini serta grounding dalam aplikasi Gemini dan Vertex AI. Dokumentasi perangkak Google menyatakan ia tidak menjejaskan kemasukan dalam Search dan bukan isyarat kedudukan. AI Overviews menggunakan perangkakan Googlebot biasa.
  - question: Bagaimana mengeluarkan laman saya daripada AI Overviews tetapi kekal dalam Google Search?
    answer: Guna kawalan Search generative AI di bawah Settings dalam Search Console. Google menyatakan mengecualikan laman anda mengeluarkannya daripada AI Overviews, AI Mode dan ciri AI Discover, termasuk pautan, dan ia tidak digunakan sebagai isyarat kedudukan untuk bahagian lain Search. Biasanya ia berkesan dalam beberapa hari. Pilihan lama, nosnippet, turut membuang snippet biasa anda.
  - question: Adakah robots.txt menghalang semua bot AI?
    answer: Tidak. robots.txt hanyalah permintaan, dan perangkak yang beretika akan mematuhinya. OpenAI menyatakan peraturan robots.txt mungkin tidak terpakai kepada ChatGPT-User, yang mengambil halaman apabila seseorang meminta ChatGPT berbuat demikian. Untuk menyekat bot yang tidak patuh, anda perlukan peraturan firewall atau bot pada hos atau CDN.
  - question: Perlukah saya ada fail llms.txt?
    answer: Tidak untuk Google. Google menyatakan llms.txt diabaikan oleh Google Search dan tiada fail AI khas diperlukan untuk muncul dalam ciri AI-nya. Syarikat AI lain mungkin membacanya, tetapi tiada bukti ia mengubah kekerapan anda dipetik.
  - question: Berapa lama perubahan robots.txt mengambil kesan?
    answer: OpenAI menyatakan perubahan untuk perangkak carian mereka boleh mengambil masa kira-kira 24 jam. Google membaca semula robots.txt secara berkala, biasanya dalam sehari. Semak fail langsung di domainanda.com/robots.txt selepas setiap perubahan.
---

Jawapan ringkas: bagi kebanyakan perniagaan di Malaysia dan Singapura, benarkan perangkak yang menggerakkan carian, sekat perangkak latihan hanya jika ada sebab, dan pastikan hos anda tidak membuat pilihan itu bagi pihak anda. Bagi perniagaan kecil, ditemui dalam Google dan carian ChatGPT biasanya lebih penting berbanding menghalang halaman perkhidmatan daripada data latihan.

## Perangkak carian dan perangkak latihan berbeza

Syarikat AI kini menjalankan lebih daripada satu perangkak, dan setiap satu ada tugas berbeza.

| Perangkak | Syarikat | Tugas | Jika disekat |
| --- | --- | --- | --- |
| Googlebot | Google | Merangkak untuk Google Search, termasuk AI Overviews dan AI Mode | Anda hilang daripada Google Search |
| Google-Extended | Google | Token robots.txt untuk latihan Gemini dan grounding dalam aplikasi Gemini | Tiada kesan pada Search, menurut Google |
| OAI-SearchBot | OpenAI | Mencari halaman untuk jawapan carian ChatGPT | Anda tidak lagi muncul dalam jawapan carian ChatGPT |
| GPTBot | OpenAI | Mengumpul kandungan yang mungkin melatih model OpenAI | Tiada kesan pada carian ChatGPT, menurut OpenAI |
| ChatGPT-User | OpenAI | Mengambil halaman apabila seseorang meminta ChatGPT | robots.txt mungkin tidak terpakai, kata OpenAI |

Halaman perangkak OpenAI menyatakan setiap tetapan adalah berasingan. Contohnya, anda boleh membenarkan OAI-SearchBot dan menyekat GPTBot.

## Apa fungsi pilihan keluar baharu Google

Sebelum 2026, satu-satunya cara untuk mengecualikan kandungan daripada AI Overviews ialah peraturan nosnippet, yang turut membuang snippet carian biasa anda. Pada Januari 2026, Google menyatakan ia sedang meneroka cara untuk laman memilih keluar khusus daripada ciri AI generatifnya.

Tetapan "Search generative AI" kini terdapat di bawah Settings dalam Search Console. Menurut Search Engine Journal, ia bermula dengan laman di UK pada Jun 2026, dan Google menyatakan ia sampai kepada semua laman web di seluruh dunia pada 31 Ogos 2026. Mengecualikan laman akan mengeluarkannya daripada AI Overviews, AI Mode dan ciri AI Discover, termasuk pautan. Ia terpakai kepada seluruh harta, bukan halaman demi halaman, dan tidak menjejaskan latihan AI, yang dikawal oleh Google-Extended.

Bagi kebanyakan perniagaan, mengaktifkannya bukan pertukaran yang baik. Jawapan AI di Google menjadi titik mula bagi semakin banyak carian, dan memilih keluar bermakna pautan anda tiada di situ.

## Semak hos anda sebelum mengubah robots.txt

Cloudflare mengumumkan pada 1 Julai 2025 bahawa ia akan menyekat perangkak AI secara lalai bagi kandungan yang diakses tanpa kebenaran, dan setiap domain baharu akan ditanya sama ada mahu membenarkannya. Jika laman anda di belakang Cloudflare, pilihan yang dibuat semasa mendaftar mungkin sudah menyekat bot yang anda mahu.

Sesetengah plugin keselamatan dan hos juga menyekat bot yang tidak dikenali. Buka papan pemuka hos atau CDN anda dan cari tetapan perangkak AI atau bot sebelum menganggap robots.txt satu-satunya kawalan.

## Contoh robots.txt untuk laman perniagaan

Contoh ini membenarkan perangkak carian dan menyekat dua token latihan utama. Ubah mengikut pilihan anda.

```
User-agent: GPTBot
Disallow: /

User-agent: Google-Extended
Disallow: /

User-agent: *
Allow: /

Sitemap: https://www.example.com.my/sitemap.xml
```

Jika anda tidak kisah kandungan anda digunakan untuk latihan, yang boleh membantu alat AI menerangkan perniagaan anda dengan betul, buang sahaja dua blok pertama. Walau apa pun pilihan anda, jangan sekat Googlebot atau OAI-SearchBot melainkan anda mahu hilang daripada alat carian itu.

<figure class="ph"><img src="/images/articles/block-ai-crawlers-robots-txt-1.jpg" alt="Editor kod memaparkan fail robots.txt yang menyekat GPTBot dan Google-Extended, membenarkan perangkak lain dan menyenaraikan peta laman." width="1600" height="900" loading="lazy" decoding="async"><figcaption>Contoh robots.txt daripada artikel ini</figcaption></figure>

## Pilihan mana sesuai untuk laman anda

Tiada satu jawapan yang betul, jadi pilih mengikut cara laman anda menjana pendapatan.

- **Perniagaan perkhidmatan dan kedai.** Benarkan perangkak carian. Disebut dalam jawapan AI boleh membawa pertanyaan, dan kebanyakan halaman anda memang halaman jualan.
- **Penerbit dan penulis blog.** Artikel anda ialah produk anda. Ramai menyekat perangkak latihan dan membenarkan perangkak carian, kemudian memantau sama ada jawapan AI membawa lawatan.
- **Kandungan berbayar atau untuk ahli.** Letakkan di belakang log masuk. robots.txt adalah awam dan hanya permintaan, jadi ia bukan kunci.
- **Laman dengan halaman sensitif.** Kawasan admin, halaman ujian dan fail peribadi perlu dilindungi dengan kata laluan atau noindex, bukan sekadar disorok daripada bot AI.

## Cara menyemak ia berfungsi

1. Buka domainanda.com/robots.txt dalam pelayar dan baca fail yang sedang aktif.
2. Dalam Search Console, guna laporan robots.txt untuk memastikan Google boleh membaca fail itu.
3. Semak log pelayan atau CDN untuk nama perangkak di atas.
4. Tanya ChatGPT tentang perniagaan anda sehari dua kemudian dan lihat sama ada ia memetik halaman anda.
5. Ulang semakan ini setiap kali anda menukar hos, CDN atau plugin keselamatan, kerana tetapan bot boleh berubah tanpa disedari.

Untuk gambaran lebih luas, baca panduan kami tentang [cara perniagaan anda disebut dalam jawapan AI](/ms/ai-search/ai-answers-local-business-malaysia-singapore/), dan artikel kami tentang [menyediakan laman web untuk ejen AI](/ms/web-development/ai-agent-ready-website/).

## Apa yang kami belum tahu

Kami belum menguji pilihan keluar Search Console pada laman ini. Search Engine Journal melaporkan kawalan peringkat halaman dijangka menjelang Mac 2027, jadi buat masa ini pilihan itu meliputi seluruh harta atau bahagian. Nama dan peraturan perangkak berubah, jadi semak halaman rasmi setiap syarikat sebelum bergantung pada mana-mana senarai, termasuk senarai ini.
