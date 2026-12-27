2026

WRAPPED PORTFOLIO

Product Requirements Document & Technical Documentation

| PROJECT STATEMENT

A personal portfolio presented as an immersive year-in-review
experience, inspired by Spotify Wrapped. It combines professional
portfolio content with bold editorial visuals, colorful chapter-based
storytelling, and carefully controlled motion. \|

| --- \|

Prepared for: Alvin Jauhari

Document status: Draft v1.0 --- consolidated from product brainstorming

Date: 27 December 2026

Primary language: Indonesian documentation; website copy may use
Indonesian or English based on final content direction.

## Document Control

| Item \| Description \|

| --- \| --- \|

| Product name \| Working title: 2026 Wrapped Portfolio \|

| Product type \| Personal portfolio / interactive year-in-review
  website \|

| Primary owner \| Alvin Jauhari \|

| Document version \| 1.0 \|

| Status \| Draft for implementation planning \|

| Primary platform \| Responsive web, desktop-first design with mobile
  adaptation \|

| Deployment target \| Vercel \|

| Data strategy \| Static, typed content files for initial release \|

### How to Use This Document

Dokumen ini menjadi sumber acuan utama untuk perencanaan, desain,
implementasi, dan validasi. Tim atau AI coding agent harus membaca
bagian scope, design principles, architecture, dan acceptance criteria
sebelum melakukan perubahan kode.

-   Keputusan berstatus Confirmed merupakan keputusan yang sudah
    disepakati dalam brainstorming.

-   Keputusan berstatus Recommended merupakan rekomendasi teknis yang
    dapat dikonfirmasi saat setup.

-   Konten yang belum tersedia ditandai sebagai TBD atau placeholder.
    Jangan mengarang angka, pencapaian, penggunaan model, maupun klaim.

-   Dokumen ini tidak mengharuskan backend, autentikasi, CMS, atau
    database pada versi pertama.

## 1. Executive Summary

2026 Wrapped Portfolio adalah website portfolio personal yang mengemas
informasi profesional dalam format pengalaman interaktif ala Spotify
Wrapped. Konten dasarnya tetap mengikuti portfolio konvensional---About,
Projects, Tools, Skills, Experience, Achievements, dan Contact---namun
disajikan sebagai rangkaian chapter visual yang ekspresif.

Keunikan utama website adalah penekanan pada perjalanan membangun produk
dengan bantuan AI. Pengunjung dapat mengenal project yang dibuat, AI
agents yang digunakan, AI harness atau lingkungan kerja agent, model AI
teratas, serta teknologi dan pengalaman profesional.

| PRODUCT NORTH STAR

Pengunjung dapat memahami siapa Alvin, apa yang telah dibangun,
bagaimana ia bekerja dengan AI, dan bagaimana cara
menghubunginya---dalam pengalaman yang terasa seperti cerita, bukan
sekadar daftar kartu portfolio. \|

| --- \|

### 1.1 Product Vision

Membangun personal portfolio yang memorable, memiliki identitas visual
kuat, dan menunjukkan hubungan antara kreativitas, software development,
serta penggunaan AI dalam proses membangun produk.

### 1.2 Product Goals

-   Menyajikan identitas, kemampuan, karya, dan pengalaman secara jelas
    dan kredibel.

-   Membedakan portfolio dari template developer portfolio yang generik.

-   Menggunakan visual storytelling ala Wrapped tanpa menyalin identitas
    atau aset Spotify.

-   Menampilkan AI agents, harness, dan model AI sebagai bagian dari
    workflow profesional.

-   Memberikan pengalaman yang responsif, accessible, dan cepat di
    desktop maupun mobile.

-   Mudah diperbarui melalui data terstruktur tanpa mengubah komponen
    presentasi.

### 1.3 Success Criteria

| Area \| Indikator keberhasilan \|

| --- \| --- \|

| Comprehension \| Pengunjung dapat mengidentifikasi pemilik website,
  fokus keahlian, dan project unggulan dengan cepat. \|

| Engagement \| Chapter dapat dijelajahi melalui scroll, navigasi, dan
  keyboard tanpa dead-end. \|

| Credibility \| Seluruh angka, ranking model, project, dan pengalaman
  memiliki sumber atau konfirmasi pemilik. \|

| Usability \| Layout dan interaksi berfungsi pada desktop, tablet, dan
  mobile. \|

| Performance \| Animasi tidak menghambat interaksi; gambar dan aset
  dimuat secara efisien. \|

| Maintainability \| Konten utama dikelola melalui file data bertipe dan
  komponen reusable. \|

## 2. Product Scope

### 2.1 In Scope --- Version 1

-   Single-page portfolio dengan chapter/section yang berurutan.

-   Hero dan introduction.

-   About / personal profile.

-   Featured projects dengan detail, role, tech stack, status, dan
    tautan.

-   AI agents yang digunakan beserta fungsi/use case.

-   AI harness dan workflow environment yang digunakan.

-   Top AI models dalam format ranking atau kategori.

-   Tech stack dan development tools.

-   Experience, achievements, collaborations, dan content creation.

-   Contact dan social links.

-   Chapter progress/navigation dan interaksi scroll.

-   Responsive layout, reduced-motion support, metadata SEO dasar.

-   Static typed data source.

### 2.2 Out of Scope --- Initial Release

-   Login, user account, dan dashboard admin.

-   CMS visual atau editor konten berbasis web.

-   Live synchronization dengan provider AI atau IDE usage APIs.

-   Real-time token tracking dan billing analytics.

-   Backend database jika belum ada kebutuhan nyata.

-   User-generated Wrapped atau personalisasi per pengunjung.

-   AI chatbot di dalam portfolio.

-   E-commerce, payment, dan subscription.

-   Replikasi persis UI, logo, atau aset proprietary Spotify.

### 2.3 Future Enhancements

-   Behind the Build: dokumentasi proses pembuatan website dan
    eksperimen AI.

-   Shareable recap cards yang dapat diekspor sebagai gambar.

-   Data usage dashboard dengan metodologi dan sumber data
    terverifikasi.

-   CMS/headless content source jika frekuensi update meningkat.

-   Multilingual content jika dibutuhkan.

## 3. Target Audience & User Stories

### 3.1 Primary Audiences

| Audience \| Kebutuhan utama \|

| --- \| --- \|

| Recruiter / hiring manager \| Memahami kemampuan, pengalaman,
  kontribusi, dan kualitas project. \|

| Potential client / brand \| Menilai kredibilitas, kualitas eksekusi,
  komunikasi, dan peluang kolaborasi. \|

| Developer / builder \| Melihat project, tech stack, AI workflow,
  tools, dan eksperimen. \|

| Community / audience \| Mengenal perjalanan, pencapaian, dan karya
  secara menarik. \|

### 3.2 Core User Stories

-   Sebagai pengunjung baru, saya ingin memahami siapa pemilik portfolio
    dan fokus keahliannya dari bagian pembuka.

-   Sebagai recruiter, saya ingin melihat project unggulan, kontribusi,
    dan tautan demo atau repository.

-   Sebagai developer, saya ingin mengetahui AI agents, harness, model,
    dan tools yang digunakan.

-   Sebagai calon klien, saya ingin melihat pengalaman, kolaborasi, dan
    cara menghubungi pemilik portfolio.

-   Sebagai pengguna mobile, saya ingin menjelajahi seluruh chapter
    tanpa interaksi yang sulit atau layout yang terpotong.

-   Sebagai pemilik website, saya ingin memperbarui konten melalui data
    files tanpa mengubah layout.

## 4. Information Architecture & Chapter Specification

Website disusun sebagai single-page, chapter-based experience. Urutan di
bawah merupakan urutan default. Chapter dapat memiliki variasi layout
dan warna aksen, tetapi tetap menggunakan sistem tipografi, spacing,
navigasi, dan motion yang konsisten.

| Chapter \| Tujuan \| Konten utama \| Arahan presentasi \|

| --- \| --- \| --- \| --- \|

| 01 --- Hero / Opening \| Memperkenalkan identitas dan mengundang
  pengunjung menjelajahi recap. \| Nama, role/headline, tahun 2026, CTA
  Explore, visual utama. \| Full-screen editorial hero; typography
  oversized; accent hijau; motion pembuka ringan. \|

| 02 --- About Me \| Memberi konteks personal dan profesional. \| Bio
  singkat, background, fokus keahlian, prinsip kerja, portrait opsional.
  \| Editorial split layout atau portrait + text; jangan terlalu
  panjang. \|

| 03 --- Featured Projects \| Menunjukkan bukti kemampuan melalui karya
  nyata. \| Nama project, problem, solusi, deskripsi, role, kontribusi,
  tech stack, status, demo/repo, screenshot. \| Project feature besar
  dengan variasi komposisi; detail dapat dibuka melalui modal atau
  halaman eksternal. \|

| 04 --- AI Agents \| Menunjukkan agent yang menjadi bagian workflow. \|
  Nama agent, kategori, use case, peran dalam workflow, frekuensi jika
  terverifikasi. \| Ranking atau editorial roster; jangan menyamakan
  agent dengan model. \|

| 05 --- AI Harness \| Menjelaskan lingkungan dan sistem yang
  mengorkestrasi agent. \| Harness/tooling, terminal/IDE, skills,
  memory, tools, workflow, integrasi. \| Diagram modular atau visual
  workflow; beri penjelasan singkat yang mudah dipahami. \|

| 06 --- Top AI Models \| Menampilkan model AI yang paling sering atau
  paling penting digunakan. \| Nama model, provider, kategori, use case,
  ranking, periode dan basis ranking. \| Top 5 / podium / ranking;
  posisi teratas paling dominan. Hindari angka penggunaan palsu. \|

| 07 --- Tech Stack & Arsenal \| Merangkum kemampuan teknis dan toolset.
  \| Language, framework, database, infrastructure, developer tools,
  creative tools. \| Logo grid atau kategori; logo sekadar pendukung,
  bukan pengganti penjelasan. \|

| 08 --- Experience & Achievements \| Menunjukkan pengalaman, validasi
  eksternal, dan milestone. \| Organisasi, peran, tanggal, pencapaian,
  event, sponsorship, collaboration, content metrics bila terverifikasi.
  \| Timeline atau highlight editorial. \|

| 09 --- Closing / Contact \| Mengubah ketertarikan menjadi koneksi atau
  peluang kolaborasi. \| Closing statement, email, GitHub, LinkedIn,
  social links, CTA. \| Penutup dengan visual kuat dan CTA jelas. \|

### 4.1 Content Rules

-   Project harus menjelaskan problem, solusi, kontribusi pribadi, dan
    status secara ringkas.

-   Bedakan project yang sudah live, prototype, private testing, dan
    concept/experiment.

-   AI agent adalah aplikasi/agent yang menjalankan tugas; model AI
    adalah model yang digunakan oleh agent atau workflow; harness adalah
    lingkungan/tooling yang mengatur interaksi agent dengan model dan
    tools.

-   Top AI Models harus didasarkan pada data atau penilaian pemilik yang
    dijelaskan. Jika tidak ada telemetry lengkap, gunakan label
    'favorite' atau 'frequently used' yang dikonfirmasi, bukan klaim
    kuantitatif.

-   Jangan tampilkan data sensitif, API keys, private repository, atau
    informasi kontrak sponsorship yang belum boleh dipublikasikan.

-   Setiap external link harus diperiksa sebelum rilis.

## 5. Functional Requirements

| ID \| Requirement \| Description \| Priority \|

| --- \| --- \| --- \| --- \|

| FR-01 \| Chapter rendering \| Setiap chapter tampil sesuai urutan dan
  dapat dijelajahi dalam satu halaman. \| Must \|

| FR-02 \| Navigation \| Pengunjung dapat berpindah chapter melalui
  progress/navigation control. \| Must \|

| FR-03 \| Scroll interaction \| Scroll natural menjadi mekanisme utama;
  snapping/pinning hanya jika meningkatkan pengalaman. \| Must \|

| FR-04 \| Keyboard navigation \| Arrow Up/Down, Page Up/Down, Home/End
  dapat digunakan secara wajar; Space tidak boleh merusak interaksi
  form/link. \| Should \|

| FR-05 \| Project details \| Project menampilkan metadata dan tautan
  yang tersedia; tidak menampilkan field kosong sebagai klaim. \| Must
  \|

| FR-06 \| AI agent listing \| Agent ditampilkan terpisah dari model AI
  dan disertai use case. \| Must \|

| FR-07 \| Harness explanation \| Harness ditampilkan sebagai
  workflow/environment, bukan sekadar daftar model. \| Must \|

| FR-08 \| Model ranking \| Model dapat ditampilkan dalam ranking Top 5
  atau kategori; urutan harus berasal dari data terkonfirmasi. \| Must
  \|

| FR-09 \| Tech stack grouping \| Tools dan teknologi dikelompokkan
  berdasarkan kategori. \| Must \|

| FR-10 \| Experience timeline \| Experience/achievement ditampilkan
  secara kronologis atau berdasarkan relevansi. \| Must \|

| FR-11 \| Contact links \| Email dan social links dapat diakses dan
  memiliki label yang jelas. \| Must \|

| FR-12 \| Responsive behavior \| Semua chapter berfungsi pada desktop,
  tablet, dan mobile. \| Must \|

| FR-13 \| Reduced motion \| Animasi non-esensial dikurangi atau
  dinonaktifkan ketika prefers-reduced-motion aktif. \| Must \|

| FR-14 \| Content data separation \| Konten dipisahkan dari komponen UI
  melalui typed data files. \| Must \|

| FR-15 \| SEO metadata \| Title, description, favicon, Open Graph
  metadata, dan semantic headings tersedia. \| Should \|

| FR-16 \| Shareable recap \| Pengunjung dapat membagikan link website;
  export image dapat ditambahkan setelah MVP. \| Could \|

## 6. UX & Interaction Specification

### 6.1 Navigation Model

-   Natural vertical scroll adalah interaksi default.

-   Tampilkan progress indicator yang menunjukkan posisi chapter atau
    persentase perjalanan.

-   Navigation dapat berupa floating minimal control atau chapter index
    yang tidak mendominasi konten.

-   Klik chapter index harus melakukan scroll ke target dengan
    mempertimbangkan reduced motion.

-   Active chapter ditentukan berdasarkan intersection/scroll progress,
    bukan hardcoded timer.

-   Pada mobile, navigasi harus ringkas dan tidak menutupi konten.

### 6.2 Motion Principles

| Interaction \| Expected behavior \| Constraint \|

| --- \| --- \| --- \|

| Hero entrance \| Typography/visual masuk dengan timing terarah. \|
  Tidak menunda akses ke konten. \|

| Chapter transition \| Perubahan warna/elemen memberi rasa perpindahan
  chapter. \| Hindari transisi berlebihan dan efek yang mengganggu. \|

| Scroll reveal \| Elemen muncul saat masuk viewport. \| Tidak boleh
  membuat konten hilang jika JS/animation gagal. \|

| Counter \| Angka count-up saat terlihat. \| Nilai final harus tetap
  terbaca tanpa animasi. \|

| Project interaction \| Hover/focus memberi feedback visual. \| Touch
  users tetap mendapat affordance yang jelas. \|

| Pinned sequence \| Digunakan hanya pada chapter terpilih. \| Jangan
  memaksa pinning pada mobile atau viewport pendek. \|

### 6.3 Accessibility

-   Semua kontrol interaktif dapat diakses melalui keyboard dan memiliki
    focus state yang terlihat.

-   Gunakan semantic HTML: header, nav, main, section, article, footer,
    button, dan anchor sesuai fungsi.

-   Pastikan kontras teks memadai, terutama teks kecil di atas
    background berwarna.

-   Jangan menyampaikan informasi hanya melalui warna.

-   Gunakan alt text deskriptif untuk gambar bermakna; gambar dekoratif
    menggunakan alt kosong.

-   Respect prefers-reduced-motion dan sediakan fallback tanpa animasi
    kompleks.

-   Jangan mengunci scroll atau keyboard focus tanpa alasan UX yang
    kuat.

## 7. Visual Design System

### 7.1 Design Direction

Arah visual: Spotify Wrapped-inspired, expressive, bold, playful,
editorial, dan modern. Inspirasi diambil dari penggunaan warna berani,
typography besar, komposisi asimetris, dan storytelling per slide.
Website tidak boleh menggunakan logo, ilustrasi, atau aset proprietary
Spotify seolah-olah produk resmi Spotify.

### 7.2 Color Tokens

| Token \| Hex \| Usage \|

| --- \| --- \| --- \|

| Spotify Green / Primary \| #1DB954 \| Primary accent, CTA, highlight,
  hero emphasis. \|

| Deep Green \| #0B3D2E \| Dark green surfaces atau chapter background.
  \|

| Electric Purple \| #8B5CF6 \| Secondary chapter accent. \|

| Vibrant Pink \| #F15BB5 \| Project/creative highlights. \|

| Bright Yellow \| #FEE440 \| Achievement/highlight accent. \|

| Base Background \| #121212 \| Primary dark background. \|

| Primary Text \| #FAFAFA \| Headings and high-priority text. \|

| Secondary Text \| #A1A1AA \| Supporting copy and metadata. \|

Warna aksen per chapter boleh berubah, tetapi harus mengikuti contrast
rules dan design tokens. Jangan menerapkan semua warna sekaligus pada
setiap section.

### 7.3 Typography

| Role \| Recommended font \| Usage \|

| --- \| --- \| --- \|

| Display / Headline \| Plus Jakarta Sans or Space Grotesk \| Oversized
  headlines, hero, chapter titles. \|

| Body \| Inter \| Paragraphs, descriptions, supporting content. \|

| Data / Technical \| JetBrains Mono \| Numbers, labels, technical
  metadata. \|

### 7.4 Layout & Spacing

-   Design reference viewport: desktop 1440 × 900 px; mobile 390 × 844
    px.

-   Main content max-width target: approximately 1200 px.

-   Chapter target height: around 100svh where content allows;
    content-heavy sections may grow naturally.

-   Desktop heading scale may range around 64--120 px for display
    moments, responsive down on smaller screens.

-   Use generous whitespace intentionally, but avoid excessive empty
    space that hides content.

-   Rounded corners may be used selectively, approximately 16--24 px for
    prominent media surfaces.

-   Avoid excessive borders, card grids, gradients, glassmorphism, and
    decorative UI chrome.

-   Prefer large editorial compositions, asymmetry, layered typography,
    and strong image crops.

### 7.5 Component Language

-   Buttons: clear primary and secondary hierarchy; strong focus and
    hover states.

-   Chapter label: small uppercase or mono metadata.

-   Project showcase: image-led, editorial layout; avoid uniform
    dashboard cards.

-   Ranking: clear hierarchy with rank, model name, provider, and use
    case.

-   Logo grid: consistent logo size and visual treatment; include
    accessible text labels.

-   Progress indicator: understated and persistent only when useful.

## 8. Recommended Technology Stack

Stack dipilih untuk kebutuhan frontend-heavy, motion-rich, dan
content-driven. Tidak diperlukan backend pada MVP kecuali muncul
kebutuhan baru yang terukur.

| Layer \| Technology \| Purpose / Rationale \|

| --- \| --- \| --- \|

| UI framework \| React 19 \| Component-based architecture and reusable
  chapter sections. \|

| Build tooling \| Vite \| Fast local development and lightweight
  production build. \|

| Language \| TypeScript \| Typed content models and safer refactoring.
  \|

| Styling \| Tailwind CSS v4 \| Responsive utility styling and design
  token implementation. \|

| Animation \| GSAP + ScrollTrigger \| Timeline choreography,
  scroll-triggered animation, pinning, and complex sequences. \|

| Smooth scrolling \| Lenis (optional) \| Consistent smooth-scroll
  behavior; must be integrated carefully with GSAP. \|

| Icons \| Lucide React \| Consistent lightweight iconography. \|

| Charts \| Recharts (optional) \| Only if real data visualization is
  needed; avoid charts for decorative purposes. \|

| Data \| Static TypeScript/JSON \| Simple content updates without
  backend or CMS. \|

| Hosting \| Vercel \| Deployment, preview environments, and custom
  domain support. \|

| Version control \| Git + GitHub \| Source control and deployment
  workflow. \|

### 8.1 Dependency Policy

-   GSAP menjadi animation engine utama untuk scroll choreography dan
    timeline kompleks.

-   Jangan memasang Motion/Framer Motion pada MVP jika GSAP sudah
    menangani kebutuhan animasi utama. Tambahkan hanya jika ada
    kebutuhan component-level yang jelas dan tidak tumpang tindih.

-   Lenis bersifat opsional. Evaluasi native scroll terlebih dahulu dan
    pastikan integrasi dengan ScrollTrigger benar.

-   Recharts hanya dipasang jika terdapat data kuantitatif yang layak
    divisualisasikan.

-   Hindari UI component library besar jika komponen custom lebih sesuai
    dengan art direction.

-   Setiap dependency baru harus memiliki alasan, alternatif, dan dampak
    bundle yang dipahami.

### 8.2 Why Not Next.js for MVP?

React + Vite lebih sederhana untuk portfolio single-page yang mayoritas
kontennya statis dan berorientasi interaksi client-side. Next.js dapat
dipertimbangkan jika kebutuhan SEO dinamis, routing konten skala besar,
server-side data, atau backend berkembang. Keputusan ini bukan larangan
permanen, melainkan pilihan paling sederhana untuk scope saat ini.

## 9. Frontend Architecture

### 9.1 Proposed Folder Structure

src/ ├── app/ │ ├── App.tsx │ └── providers/ ├── components/ │ ├──
layout/ │ │ ├── Navigation.tsx │ │ ├── ProgressIndicator.tsx │ │ └──
ChapterWrapper.tsx │ ├── ui/ │ │ ├── AnimatedText.tsx │ │ ├──
Counter.tsx │ │ └── SectionHeading.tsx │ └── animations/ │ ├──
ScrollAnimations.ts │ └── Transitions.ts ├── sections/ │ ├── Hero/ │ ├──
About/ │ ├── Projects/ │ ├── AIAgents/ │ ├── AIHarness/ │ ├── AIModels/
│ ├── TechStack/ │ ├── Experience/ │ └── Contact/ ├── data/ │ ├──
profile.ts │ ├── projects.ts │ ├── ai-agents.ts │ ├── ai-harness.ts │
├── ai-models.ts │ ├── tech-stack.ts │ └── experience.ts ├── hooks/ ├──
lib/ ├── styles/ │ ├── globals.css │ └── theme.css └── assets/

### 9.2 Architecture Rules

-   App.tsx hanya mengatur composition dan global providers; jangan
    menaruh seluruh implementasi section di satu file.

-   Setiap chapter memiliki folder dan komponen utama sendiri.

-   Data portfolio dipisahkan dari komponen presentasi.

-   Animasi memiliki lifecycle yang jelas dan cleanup saat komponen
    unmount.

-   Jangan menginisialisasi ScrollTrigger/Lenis berulang tanpa cleanup.

-   Komponen presentasi menerima props bertipe dan tidak mengakses data
    global secara tersembunyi.

-   Global tokens berada di theme.css; styling section spesifik tetap
    dekat dengan section terkait bila membantu maintainability.

## 10. Data Model & Content Schema

Data awal disimpan secara statis dalam TypeScript. Schema berikut adalah
panduan konseptual; implementasi dapat disesuaikan tanpa mengubah makna
field.

### 10.1 Profile

type Profile = { name: string; headline: string; location?: string;
shortBio: string; longBio?: string; portrait?: string; email?: string;
socialLinks: Array\<{ label: string; url: string }\>; };

### 10.2 Project

type Project = { id: string; name: string; tagline: string; description:
string; problem?: string; solution?: string; role: string\[\];
techStack: string\[\]; status: "live" \| "prototype" \|
"private-testing" \| "concept" \| "archived"; year?: number;
coverImage?: string; screenshots?: string\[\]; demoUrl?: string;
repositoryUrl?: string; featured: boolean; };

### 10.3 AI Agent, Harness, and Model

type AIAgent = { id: string; name: string; description: string;
useCases: string\[\]; usageLabel?: string; // e.g. frequently used; only
if confirmed };

type AIHarness = { id: string; name: string; category: string;
description: string; capabilities: string\[\]; workflowRole?: string; };

type AIModel = { id: string; name: string; provider: string; category?:
string; useCases: string\[\]; rank?: number; rankingBasis?: string;
period?: string; };

### 10.4 Experience & Skills

type ExperienceItem = { id: string; title: string; organization: string;
description: string; startDate?: string; endDate?: string; category:
"experience" \| "achievement" \| "collaboration" \| "education" \|
"content"; externalUrl?: string; };

type SkillGroup = { category: string; items: Array\<{ name: string;
icon?: string; proficiency?: string }\>; };

### 10.5 Data Integrity

-   Gunakan nilai null/optional untuk data yang belum tersedia; jangan
    isi dengan perkiraan.

-   Ranking model harus memiliki rankingBasis atau dikonfirmasi secara
    eksplisit.

-   Token usage, biaya, dan statistik lain hanya ditampilkan jika sumber
    dan periodenya jelas.

-   Simpan status project secara eksplisit agar prototype tidak terlihat
    seperti produk live.

-   Jangan menampilkan informasi private, credentials, atau URL
    internal.

## 11. Content Preparation & Data Verification

Sebelum implementasi final, pemilik website perlu menyiapkan dan
memverifikasi materi. Data berikut merupakan checklist pengumpulan
konten, bukan klaim bahwa seluruh item sudah final.

| Content group \| Required input \| Validation \|

| --- \| --- \| --- \|

| Profile \| Bio, headline, portrait (optional), contact and social
  links. \| Owner approval; check spelling and public contact. \|

| Projects \| Project name, summary, role, tech stack, status, visuals,
  demo/repo. \| Verify ownership, status, URLs, and permission to
  publish screenshots. \|

| AI Agents \| Agent names, purpose, tasks, actual usage context. \| Do
  not confuse agent products with underlying models. \|

| AI Harness \| Harness/tooling names, architecture role, workflow
  description. \| Explain accurately; distinguish harness from IDE and
  agent. \|

| AI Models \| Model name/version, provider, use case, rank, ranking
  basis. \| Confirm exact model names and ranking method. \|

| Tech Stack \| Languages, frameworks, databases, infrastructure, tools.
  \| Only list tools actually used or clearly label learning/experiment.
  \|

| Experience \| Organization, role, dates, achievements, collaboration.
  \| Confirm dates and public disclosure permission. \|

| Metrics \| Tokens, views, subscribers, project count, other numbers.
  \| Record source, period, counting method, and confidence. \|

### 11.1 Model Ranking Method

Recommended default: Top 5 models ranked by self-reported frequency of
use across the stated period, if usage logs are incomplete. Alternative:
'Top Models I Worked With' ranked by practical importance. The website
must state which method is used. Do not imply exact telemetry when
ranking is qualitative.

### 11.2 Token Metrics Policy

Jika statistik token ditambahkan, dokumentasikan provider, periode,
jenis token (input/output/cached/reasoning bila tersedia), metode
agregasi, dan potensi overlap. Jangan menjumlahkan metrik yang
definisinya berbeda tanpa normalisasi atau catatan metodologi.

## 12. Non-Functional Requirements

| Category \| Requirement \|

| --- \| --- \|

| Performance \| Prioritize fast first content render; optimize images,
  lazy-load below-the-fold media, and avoid oversized JS bundles. \|

| Responsiveness \| Support mobile, tablet, and desktop; test narrow and
  short viewports. \|

| Accessibility \| Keyboard access, visible focus, semantic structure,
  contrast, alt text, reduced motion. \|

| Reliability \| Content remains readable if animations fail or
  JavaScript effects are unavailable. \|

| Maintainability \| Typed data files, reusable components, scoped
  animation setup, and clear naming. \|

| SEO \| Unique title/description, Open Graph image, semantic heading
  order, canonical URL when domain is final. \|

| Security \| No secrets in frontend source; external links validated;
  no unnecessary third-party scripts. \|

| Compatibility \| Test current evergreen Chrome, Firefox, Safari, and
  mobile browsers. \|

| Privacy \| Only publish information intentionally approved for public
  display. \|

### 12.1 Performance Guidance

-   Use modern image formats such as WebP/AVIF where practical and
    provide appropriate dimensions.

-   Avoid loading all large project screenshots at initial page load.

-   Use transform/opacity for most animation; avoid repeated
    layout-thrashing properties.

-   Respect prefers-reduced-motion and avoid unnecessary continuous
    animation.

-   Measure production build and real device behavior before adding
    optimization libraries.

-   Avoid autoplay audio/video; any media control must be explicit.

## 13. SEO, Analytics & Sharing

### 13.1 SEO Baseline

-   Document title: Alvin Jauhari --- 2026 Wrapped Portfolio (working
    copy).

-   Meta description describing portfolio, software development, AI
    workflows, and featured projects.

-   Open Graph and Twitter/X preview image using original artwork.

-   Favicon and theme color.

-   One clear H1 and logical heading hierarchy.

-   Descriptive alt text for meaningful project imagery.

### 13.2 Analytics

Analytics is optional for MVP. If added, collect only data needed to
understand chapter engagement and link clicks. Avoid collecting
unnecessary personal information. Any analytics provider must be
selected deliberately and disclosed where legally required.

### 13.3 Shareability

MVP supports standard URL sharing and social preview metadata.
Exportable chapter cards or a generated share image are future
enhancements, not launch blockers.

## 14. Testing & Quality Assurance

### 14.1 Test Matrix

| Test area \| Checks \|

| --- \| --- \|

| Functional \| All chapter links, navigation, project links, social
  links, and interactive controls work. \|

| Responsive \| Desktop 1440px, tablet \~768px, mobile \~390px and
  narrow mobile. \|

| Motion \| No animation deadlocks; scroll remains usable;
  reduced-motion mode works. \|

| Keyboard \| Tab order, focus visibility, chapter navigation,
  link/button semantics. \|

| Content \| No placeholder leakage, inaccurate claims, broken links, or
  empty labels. \|

| Performance \| Images optimized, no major layout shifts, acceptable
  load and scroll performance. \|

| Browser \| Current Chrome, Firefox, Safari, and mobile browser spot
  checks. \|

| Deployment \| Production build passes, routes/assets resolve, metadata
  and social preview work. \|

### 14.2 Definition of Done

-   All required MVP chapters are implemented and populated with
    owner-approved content.

-   No unapproved placeholder, invented statistic, or unverified
    achievement is visible.

-   Desktop and mobile layouts are usable and visually coherent.

-   Primary navigation, links, and interactions work.

-   Reduced-motion behavior is implemented.

-   No critical console errors or broken assets remain.

-   Production build succeeds and deployment is verified.

-   README includes setup, scripts, data editing instructions, and
    deployment notes.

## 15. Implementation Roadmap

| Phase \| Work \| Deliverable \|

| --- \| --- \| --- \|

| Phase 0 --- Content & decisions \| Confirm project name, final chapter
  order, bio, project list, agent/harness/model lists, and available
  media. \| Approved content inventory and unresolved-items list. \|

| Phase 1 --- Foundation \| Initialize React + Vite + TypeScript,
  Tailwind, lint/format conventions, folder structure, global tokens,
  and responsive base. \| Running project shell and base design system.
  \|

| Phase 2 --- Static prototype \| Build Hero, About, Projects, AI
  Agents, AI Harness, and AI Models using placeholder-safe typed data.
  \| End-to-end visual prototype with all key chapter types. \|

| Phase 3 --- Motion system \| Implement GSAP timelines, ScrollTrigger,
  progress indicator, chapter navigation, and reduced-motion fallbacks.
  \| Stable and consistent motion behavior. \|

| Phase 4 --- Complete content \| Add Tech Stack, Experience,
  Achievements, Contact, real project imagery, and verified content. \|
  Content-complete portfolio. \|

| Phase 5 --- QA & polish \| Responsive QA, accessibility, performance,
  metadata, link verification, and visual refinement. \| Release
  candidate. \|

| Phase 6 --- Deploy \| Deploy to Vercel, configure domain, verify
  production assets and social previews. \| Public launch. \|

### 15.1 Suggested Build Order

Build one representative chapter end-to-end before implementing every
section. Recommended first slice: Hero → About → AI Models. This
validates the visual language, responsive typography, navigation, and
scroll animation architecture early.

### 15.2 Risk Management

| Risk \| Impact \| Mitigation \|

| --- \| --- \| --- \|

| Over-animation \| Content becomes tiring or difficult to navigate. \|
  Use motion hierarchy; reserve complex sequences for selected chapters.
  \|

| Mobile pinning issues \| Scroll traps and poor usability. \| Use
  simpler mobile layouts and disable selected pinned timelines. \|

| Unverified usage metrics \| Credibility loss. \| Use qualitative
  labels or verified source data; document methodology. \|

| Scope creep \| Delayed launch and bloated codebase. \| Protect MVP
  scope; future ideas go to backlog. \|

| Heavy assets \| Slow loading and poor mobile experience. \| Optimize
  images, lazy-load, and limit video/3D. \|

| Dependency overlap \| Complexity and animation conflicts. \| One
  primary animation engine; justify every dependency. \|

## 16. Decisions & Open Questions

### 16.1 Confirmed Direction

-   Product is a personal portfolio, not a token analytics dashboard.

-   Visual inspiration is Spotify Wrapped: bold, creative, colorful,
    editorial, and chapter-based.

-   Portfolio content includes About, Projects, AI Agents, AI Harness,
    Top AI Models, Tech Stack, Experience/Achievements, and Contact.

-   AI Models section should emphasize a top-tier ranking/presentation.

-   The site should feel simple, minimal, elegant, and visually
    memorable despite its expressive colors.

-   Recommended stack is React + Vite + TypeScript + Tailwind CSS, with
    GSAP as the main animation engine.

-   Initial data strategy is static typed content; backend is not
    required for MVP.

### 16.2 Open Decisions Before Final Implementation

| Decision \| Recommended default \| Status \|

| --- \| --- \| --- \|

| Final product name \| 2026 Wrapped Portfolio as working name. \| Open
  \|

| Website language \| English UI copy with Indonesian option/content
  where useful, or fully Indonesian. \| Open \|

| Final domain \| Use existing personal domain or dedicated subdomain
  after confirmation. \| Open \|

| Portrait / personal imagery \| Use owner-approved portrait or
  typographic treatment. \| Open \|

| Top model ranking basis \| Self-reported frequency or practical
  importance; explicitly label method. \| Open \|

| AI harness definition \| Confirm exact tools and boundaries between
  harness, agent, IDE, and model. \| Open \|

| Token statistics \| Exclude from MVP unless verified and
  methodologically consistent. \| Recommended \|

| Scroll snapping \| Natural scroll by default; selective snapping only
  after usability testing. \| Recommended \|

| Analytics \| No analytics initially unless a clear measurement need
  exists. \| Recommended \|

## 17. Instructions for AI Coding Agents

| IMPLEMENTATION GUARDRAILS

This document is the product and technical source of truth. Inspect the
existing repository before changing code. Do not replace architecture,
rename APIs, add dependencies, or expand scope without a concrete reason
and approval. \|

| --- \|

-   Before implementation, inspect the repository structure, package
    manager, existing dependencies, scripts, and current code
    conventions.

-   If the repository is empty, initialize only the approved stack and
    the minimum required dependencies.

-   Create or update an implementation plan before making broad changes.

-   Implement in small, verifiable phases. Do not generate the entire
    website in one unreviewed change.

-   Preserve existing working behavior and avoid unrelated refactors.

-   Use the chapter and data architecture described in this document.

-   Do not invent biography, project status, metrics, model rankings,
    experience dates, or external links. Use explicit TODO placeholders
    in data files where information is missing.

-   Keep animations progressive-enhancement: content must remain
    accessible without animation.

-   Use GSAP as the primary animation engine. Do not add another
    animation library without explaining the need.

-   Test desktop and mobile after each major chapter or layout change.

-   Report changed files, dependencies added, tests/build results, and
    known limitations at the end of each implementation phase.

## 18. Initial Acceptance Checklist

-   [ ] Product direction matches a Spotify Wrapped-inspired portfolio,
    not a generic dashboard.

-   [ ] Hero clearly identifies Alvin and communicates the portfolio's
    purpose.

-   [ ] About section communicates background and professional focus.

-   [ ] Projects section presents real projects with role, status, and
    relevant links.

-   [ ] AI Agents are clearly distinguished from AI Models.

-   [ ] AI Harness explains the environment/workflow rather than listing
    unrelated tools.

-   [ ] Top AI Models has a clear, defensible ranking basis.

-   [ ] Tech Stack is grouped into understandable categories.

-   [ ] Experience and achievements are accurate and approved.

-   [ ] Contact and social links work.

-   [ ] Chapter navigation and progress state remain synchronized.

-   [ ] Scroll and animation behavior work without trapping the user.

-   [ ] Mobile experience is deliberately adapted, not merely squeezed
    desktop.

-   [ ] Reduced-motion preference is respected.

-   [ ] Content remains readable when animations are disabled.

-   [ ] All public metrics and claims are verified or clearly labeled.

-   [ ] Production build and deployment are verified.

## Appendix A --- Suggested Content Inventory

Gunakan daftar ini sebagai bahan pengumpulan data sebelum mengisi file
data final.

| Area \| Data yang perlu disiapkan \|

| --- \| --- \|

| About \| Headline, bio pendek, bio panjang, portrait (opsional),
  lokasi publik (opsional). \|

| Projects \| Nama, tagline, deskripsi, problem, solusi, role, tech
  stack, status, tahun, cover, screenshots, demo/repo. \|

| AI Agents \| Nama agent, fungsi, workflow, use case, label frekuensi
  jika terkonfirmasi. \|

| AI Harness \| Nama harness/tooling, kategori, peran, capabilities,
  contoh workflow. \|

| AI Models \| Nama dan versi model, provider, use case, ranking,
  ranking basis, periode. \|

| Tech Stack \| Language, frontend, backend, database, infrastructure,
  developer tools, creative tools. \|

| Experience \| Organisasi, jabatan/peran, tanggal, ringkasan
  kontribusi, bukti/link. \|

| Achievements \| Nama pencapaian, tanggal, konteks, hasil, link/bukti
  jika tersedia. \|

| Contact \| Email publik, GitHub, LinkedIn, website, social channels.
  \|

## Appendix B --- Glossary

| Term \| Meaning in this project \|

| --- \| --- \|

| Chapter \| Satu bagian besar dalam alur storytelling portfolio. \|

| AI Agent \| Aplikasi/agent yang menjalankan tugas dengan model dan
  tools. \|

| AI Harness \| Lingkungan atau lapisan tooling yang mengatur interaksi
  agent/model dengan konteks, tools, dan workflow. \|

| AI Model \| Model dasar yang digunakan untuk reasoning, generation,
  coding, atau tugas lain. \|

| Wrapped-inspired \| Terinspirasi oleh storytelling recap, komposisi
  warna, dan visual editorial; bukan menyalin brand assets. \|

| MVP \| Rilis awal dengan fitur inti yang cukup untuk dipublikasikan.
  \|

| Progressive enhancement \| Konten utama tetap berfungsi meskipun
  animasi atau fitur tambahan tidak tersedia. \|

| NEXT STEP

Setelah dokumen ini disetujui, tahap berikutnya adalah mengunci content
inventory dan membuat visual prototype untuk Hero, Projects, dan AI
Models. Ketiganya akan memvalidasi identitas visual dan pola interaksi
sebelum semua chapter dikembangkan. \|

| --- \|
