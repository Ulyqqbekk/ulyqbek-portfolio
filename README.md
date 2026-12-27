# Ulyqbek Ozganbai — Cybersecurity Portfolio

Современное интерактивное портфолио в стиле **Linear × Modern SOC Command Center** (тёмная сетка, динамическая подсветка по курсору, переключение режимов `SIEM / AUTO / LABS`, командная палитра `⌘K`, встроенный клиентский **Security Toolkit**, светлая **HR 10-Second Brief** модалка с печатью в PDF и **3 языка: `RU | EN | KZ`**).

## Быстрый старт

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm run build    # production-сборка в /dist
```

## Как подставить свои данные

1. **Откройте один файл:** `src/data/portfolioData.ts`
   - `PROFILE`: имя, роль, локация, email, telegram, пути к CV
   - `SOCIAL_LINKS`: ссылки на Telegram, LinkedIn, GitHub, HTB/THM
   - `EXPERIENCE`: ваши компании, должности, даты, достижения
   - `EDUCATION`: ВУЗ, год, языки
   - `PROJECTS`: архитектурные кейсы (проблема → решение → поток → метрики)
   - `CERTIFICATES`: реальные сертификаты, даты, ID и ссылки проверки
2. **Положите PDF-резюме в `public/cv/`:**
   - `public/cv/Ulyqbek_Ozganbai_CV_RU.pdf`
   - `public/cv/Ulyqbek_Ozganbai_CV_EN.pdf`
   - `public/cv/Ulyqbek_Ozganbai_CV_KZ.pdf`
3. **Задеплойте бесплатно:**
   - **Vercel / Netlify:** подключите Git-репозиторий (`npm run build`, output: `dist`).
   - Перед публикацией убедитесь, что в публичных описаниях нет внутренних IP, секретов или закрытых названий клиентов.
