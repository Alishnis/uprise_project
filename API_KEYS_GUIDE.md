# 🔑 Руководство по получению API ключей

## Google Places API

1. Перейдите в [Google Cloud Console](https://console.cloud.google.com/)
2. Создайте новый проект или выберите существующий (можно использовать тот же, что и для YouTube API)
3. Включите "Places API" в разделе "APIs & Services" → "Library"
4. Перейдите в "Credentials" → "Create Credentials" → "API Key"
5. (Рекомендуется) Ограничьте ключ только Places API для безопасности
6. Скопируйте созданный ключ

**Пример использования:**
```python
GOOGLE_PLACES_API_KEY=your_key_here
```

**Примечание:** Google Places API предоставляет $200 бесплатных кредитов в месяц, что покрывает большинство случаев использования.

## YouTube Data API v3

1. Перейдите в [Google Cloud Console](https://console.cloud.google.com/)
2. Создайте новый проект или выберите существующий
3. Включите "YouTube Data API v3" в разделе "APIs & Services"
4. Перейдите в "Credentials" → "Create Credentials" → "API Key"
5. Скопируйте созданный ключ

**Пример использования:**
```python
YOUTUBE_API_KEY=your_key_here
```

## Instagram Basic Display API

1. Перейдите на [Facebook Developers](https://developers.facebook.com/)
2. Создайте новое приложение
3. Добавьте продукт "Instagram Basic Display"
4. Настройте OAuth redirect URIs
5. Получите Access Token через OAuth flow

**Пример использования:**
```python
INSTAGRAM_ACCESS_TOKEN=your_token_here
```

**Примечание:** Instagram API требует настройки Facebook App и имеет ограничения. Для production использования может потребоваться Instagram Graph API.

## LinkedIn API

1. Перейдите на [LinkedIn Developers](https://www.linkedin.com/developers/)
2. Создайте приложение
3. Запросите доступ к нужным API продуктам
4. Получите OAuth токен через авторизацию

**Пример использования:**
```python
LINKEDIN_ACCESS_TOKEN=your_token_here
```

**Примечание:** LinkedIn API имеет строгие ограничения и требует специальной авторизации. Для полноценного использования может потребоваться партнерство с LinkedIn.

## Crunchbase API

1. Зарегистрируйтесь на [Crunchbase](https://www.crunchbase.com/)
2. Перейдите в раздел для разработчиков
3. Запросите доступ к API
4. Получите API ключ

**Пример использования:**
```python
CRUNCHBASE_API_KEY=your_key_here
```

**Примечание:** Crunchbase может иметь платные тарифы для доступа к API.

## AngelList API

**Важно:** AngelList API v1 устарел и больше не поддерживается.

Альтернативные варианты:
- Использовать веб-скрапинг (с соблюдением robots.txt и ToS)
- Искать альтернативные API для стартапов
- Использовать другие источники данных о стартапах

## Reddit API

Reddit API не требует ключа для базового использования, но рекомендуется:

1. Перейдите на [Reddit App Preferences](https://www.reddit.com/prefs/apps)
2. Создайте приложение типа "script"
3. Используйте Client ID и Client Secret для более высоких лимитов

Для текущей реализации Reddit API работает без ключей, но с ограничениями по частоте запросов.

## Рекомендации

1. **Безопасность**: Никогда не коммитьте API ключи в репозиторий
2. **Лимиты**: Большинство API имеют ограничения по количеству запросов
3. **Тестирование**: Начните с бесплатных тарифов для тестирования
4. **Мониторинг**: Следите за использованием API ключей в дашбордах провайдеров

## Пример .env файла

```env
# Обязательные ключи
GOOGLE_PLACES_API_KEY=your_google_places_key
YOUTUBE_API_KEY=your_youtube_key

# Опциональные (для расширенной функциональности)
INSTAGRAM_ACCESS_TOKEN=your_instagram_token
LINKEDIN_ACCESS_TOKEN=your_linkedin_token
CRUNCHBASE_API_KEY=your_crunchbase_key
```

**Важно:** Оба обязательных ключа (Google Places и YouTube) можно получить из одного проекта Google Cloud Console - просто включите оба API и создайте один API ключ, который будет работать для обоих.

Примечание: Приложение будет работать даже если некоторые ключи отсутствуют - соответствующие секции просто не будут возвращать данные.

