# 🚀 StartBastau - Платформа для анализа открытия бизнеса

Веб-приложение для анализа конкурентной среды, поиска стартапов, сотрудников и информации из различных платформ при открытии бизнеса.

## 📋 Функциональность

- **Анализ конкурентов**: Поиск конкурентов через Google Places API с отображением на карте
- **YouTube**: Поиск обучающих видео и материалов
- **Reddit**: Поиск обсуждений и постов по теме бизнеса
- **Instagram**: Получение постов, связанных с типом бизнеса
- **LinkedIn**: Поиск потенциальных сотрудников
- **Crunchbase**: Информация о стартапах и финансировании
- **AngelList**: Данные о стартапах и инвестициях

## 🛠 Технологии

### Backend
- Python 3.8+
- Flask
- Flask-CORS
- Requests

### Frontend
- React 18
- React Leaflet (для карт)
- Axios

## 📦 Установка

### 1. Клонирование репозитория

```bash
cd startbastau
```

### 2. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Настройка переменных окружения

Создайте файл `.env` в папке `backend/` на основе `.env.example`:

```bash
cp .env.example .env
```

Заполните API ключи:

```env
GOOGLE_PLACES_API_KEY=your_google_places_api_key_here
YOUTUBE_API_KEY=your_youtube_api_key_here
INSTAGRAM_ACCESS_TOKEN=your_instagram_access_token_here
LINKEDIN_ACCESS_TOKEN=your_linkedin_access_token_here
CRUNCHBASE_API_KEY=your_crunchbase_api_key_here
```

### 4. Frontend Setup

```bash
cd ../frontend
npm install
```

## 🚀 Запуск

### Backend

**Важно:** Перед запуском обязательно активируйте виртуальное окружение!

```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
python app.py
```

**Или используйте скрипт:**
```bash
./start-backend.sh
```

Backend будет доступен на `http://localhost:5000`

### Frontend

```bash
cd frontend
npm start
```

Frontend будет доступен на `http://localhost:3005`

## 🔑 Получение API ключей

### Google Places API
1. Перейдите в [Google Cloud Console](https://console.cloud.google.com/)
2. Создайте проект или используйте существующий (можно тот же, что и для YouTube)
3. Включите Places API в разделе "APIs & Services"
4. Создайте API ключ в разделе "Credentials"

### YouTube API
1. Перейдите в [Google Cloud Console](https://console.cloud.google.com/)
2. Создайте проект
3. Включите YouTube Data API v3
4. Создайте API ключ

### Instagram API
1. Создайте приложение в [Facebook Developers](https://developers.facebook.com/)
2. Получите Access Token через Instagram Basic Display API

### LinkedIn API
1. Создайте приложение на [LinkedIn Developers](https://www.linkedin.com/developers/)
2. Получите OAuth токен

### Crunchbase API
1. Зарегистрируйтесь на [Crunchbase](https://www.crunchbase.com/)
2. Получите API ключ в разделе для разработчиков

### AngelList API
Примечание: AngelList API v1 устарел. Может потребоваться альтернативный подход.

## 📱 Использование

1. Откройте `http://localhost:3005` в браузере
2. Введите тип бизнеса (например: "ресторан", "IT-стартап")
3. Введите координаты местоположения (широта и долгота) или используйте кнопку для определения текущего местоположения
4. Нажмите "Начать анализ"
5. Просмотрите результаты во вкладках:
   - 🏢 Конкуренты (карта и список)
   - 📺 YouTube (видео)
   - 💬 Reddit (посты)
   - 📷 Instagram (посты)
   - 💼 LinkedIn (профили)
   - 🚀 Стартапы (Crunchbase и AngelList)

## ⚠️ Важные примечания

1. **API ключи**: Некоторые API требуют регистрации и могут иметь ограничения по количеству запросов
2. **LinkedIn API**: Имеет строгие ограничения и требует специальной авторизации
3. **Instagram API**: Требует настройки Facebook App и может иметь ограничения
4. **AngelList API**: Версия 1 устарела, может потребоваться обновление интеграции

## 🎨 Особенности UI

- Современный градиентный дизайн
- Адаптивная верстка для мобильных устройств
- Интерактивная карта с маркерами конкурентов
- Вкладки для навигации по разным типам данных
- Карточки с hover-эффектами

## 📝 Структура проекта

```
startbastau/
├── backend/
│   ├── app.py              # Flask приложение
│   ├── requirements.txt    # Python зависимости
│   ├── .env.example        # Пример конфигурации
│   └── .gitignore
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/     # React компоненты
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## 🔧 Разработка

Для разработки рекомендуется:
- Использовать виртуальное окружение для Python
- Настроить ESLint для React кода
- Использовать `.env` файлы для конфигурации (не коммитить их в git)

## 📄 Лицензия

MIT License

## 🤝 Вклад

Приветствуются pull requests и issues!

