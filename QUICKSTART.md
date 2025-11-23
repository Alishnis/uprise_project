# 🚀 Быстрый старт

## Решение ошибки "ModuleNotFoundError: No module named 'flask'"

Если вы получили эту ошибку, это означает, что Flask не установлен. Все зависимости уже установлены в виртуальном окружении.

## Запуск backend

### Вариант 1: Используя скрипт (рекомендуется)

```bash
./start-backend.sh
```

### Вариант 2: Вручную

```bash
cd backend
source venv/bin/activate  # Активация виртуального окружения ОБЯЗАТЕЛЬНА!
python app.py
```

**⚠️ Важно:** Всегда активируйте виртуальное окружение перед запуском!

Проверка активации: в начале строки терминала должно появиться `(venv)`.

## Запуск frontend

```bash
cd frontend
npm install  # Только при первом запуске
npm start
```

Или используйте скрипт:
```bash
./start-frontend.sh
```

## Проверка работы

1. Backend должен быть доступен на: http://localhost:5000
2. Frontend должен быть доступен на: http://localhost:3005
3. Проверьте backend: откройте http://localhost:5000/api/health - должно вернуться `{"status":"ok"}`

## Проблемы?

- **"command not found: ./start-backend.sh"**: Убедитесь, что скрипт исполняемый: `chmod +x start-backend.sh`
- **"No module named 'flask'"**: Активируйте виртуальное окружение: `source backend/venv/bin/activate`
- **Порт занят**: Измените порт в `app.py` или завершите процесс, занимающий порт 5000

