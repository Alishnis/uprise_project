#!/bin/bash

# Скрипт для запуска frontend

cd frontend

# Проверка node_modules
if [ ! -d "node_modules" ]; then
    echo "Установка зависимостей..."
    npm install
fi

# Запуск React приложения
echo "Запуск frontend на http://localhost:3005"
npm start

