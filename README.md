# 🎂 HasCake - Изысканные торты ручной работы

<div align="center">
  <img src="https://img.shields.io/badge/Next.js-14.0.4-black?style=for-the-badge&logo=next.js" alt="Next.js">
  <img src="https://img.shields.io/badge/React-18.2.0-blue?style=for-the-badge&logo=react" alt="React">
  <img src="https://img.shields.io/badge/TypeScript-5.3.3-blue?style=for-the-badge&logo=typescript" alt="TypeScript">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.3.6-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS">
</div>

<div align="center">
  <h3>Современный интернет-магазин тортов с доставкой по Москве</h3>
  <p>Элегантный дизайн • Быстрая загрузка • Мобильная адаптация • Безопасные заказы</p>
</div>

---

## ✨ Особенности

### 🛍️ **Полнофункциональный магазин**
- Каталог тортов с детальными описаниями
- Корзина с управлением количеством товаров
- Адаптивная система заказов

### 📱 **Современный UX/UI**
- Полная адаптация под мобильные устройства
- Плавные анимации и переходы
- Интуитивно понятный интерфейс
- Элегантная цветовая палитра

### 🚚 **Умная доставка**
- Выбор адреса только в пределах Москвы
- Валидация районов и округов
- Автозаполнение адресных данных

### 📞 **Автоформатирование**
- Телефонные номера в формате `+7 900 300-30-30`
- Валидация email адресов
- Проверка корректности данных

### 🔒 **Безопасность**
- Серверная обработка заказов через API Routes
- Защищенное хранение токенов в переменных окружения
- Валидация данных на backend

### 📬 **Уведомления**
- Автоматическая отправка заказов в Telegram
- Детальная информация о клиенте и заказе
- Моментальные push-уведомления

---
## 🎨 Технологический стек
### Frontend
- Next.js 14 - React фреймворк с App Router
- React 18 - Библиотека для UI
- TypeScript - Типизированный JavaScript
- Tailwind CSS - Utility-first CSS фреймворк

### Backend
- Next.js API Routes - Серверные API endpoints
- Node.js - Серверная среда выполнения

### Интеграции
- Telegram Bot API - Уведомления о заказах
- Font Awesome - Иконки
- Google Fonts - Шрифты (Playfair Display, Inter)
- Инструменты разработки
- ESLint - Линтер кода
- PostCSS - Обработка CSS
- Autoprefixer - Автоматические CSS префиксы
## 📱 Адаптивность
### Сайт полностью адаптирован для всех устройств:

- Desktop (1200px+) - Полная функциональность
- Tablet (768px-1199px) - Оптимизированный layout
- Mobile (320px-767px) - Мобильная версия с touch-friendly интерфейсом

---


## 🚀 Быстрый старт

### Предварительные требования
- Node.js 18.0 или выше
- npm, yarn или pnpm

### Установка

1. **Клонируйте репозиторий**
```bash
git clone https://github.com/yourusername/hascake-nextjs.git
cd hascake-nextjs
```

2. **Установите зависимости**
```bash
npm install
# или
yarn install
# или
pnpm install
```

3. **Настройте переменные окружения**
```bash
cp .env.example .env.local
```


4. **Отредактируйте .env.local:**
```bash
# Telegram Bot Configuration
TELEGRAM_BOT_TOKEN=your_bot_token_here
TELEGRAM_CHAT_ID=your_chat_id_here
# Security
NEXTAUTH_SECRET=your_random_secret_key
NEXTAUTH_URL=http://localhost:3000
```
5. **Запустите сервер разработки**
```bash
npm run dev
# или
yarn dev
# или
pnpm dev
```
