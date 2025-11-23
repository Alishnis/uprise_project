#!/bin/bash

# Скрипт для запуска backend сервера

cd "$(dirname "$0")/backend" || exit

# Проверка виртуального окружения
if [ ! -d "venv" ]; then
    echo "Создание виртуального окружения..."
    python3 -m venv venv
    if [ $? -ne 0 ]; then
        echo "Ошибка при создании виртуального окружения!"
        exit 1
    fi
fi

# Активация виртуального окружения
source venv/bin/activate

# Установка/обновление зависимостей
echo "Проверка зависимостей..."
pip install -q -r requirements.txt

# Проверка .env файла
if [ ! -f ".env" ]; then
    echo "⚠️  Внимание: файл .env не найден!"
    echo "Создайте файл .env и добавьте ваши API ключи (см. API_KEYS_GUIDE.md)"
    echo ""
fi

# Запуск сервера
echo "🚀 Запуск backend сервера на http://localhost:5001"
echo "Для остановки нажмите Ctrl+C"
echo ""
python app.py

