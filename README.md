# Веб-приложение для планирования тренировок

Веб-приложение, разработанное в рамках учебного проекта. Позволяет пользователям планировать свои тренировки, добавлять упражнения, отмечать выполненные занятия и отслеживать статистику активности.

## Функционал (MVP)
- Создание, редактирование и удаление тренировок;
- Указание типа тренировки (силовая, кардио, бег, другое), даты и длительности;
- Добавление упражнений к тренировке (название, подходы, повторы, вес);
- Отметка тренировки как «выполненной»;
- Просмотр списка всех тренировок;
- Просмотр статистики за выбранный период (общее количество тренировок, суммарная длительность, распределение по типам).

## Технологический стек
Frontend:
- React 19 (TypeScript)
- React Router v7
- Tailwind CSS (для стилизации)
- Vite (сборщик)

**Backend:**
- Node.js
- Hono (веб-фреймворк)
- Zod (валидация данных)

База данных:
- PostgreSQL

## Как запустить проект локально

Для запуска вам понадобятся установленные **Node.js** и **PostgreSQL**.

### 1. Настройка базы данных
Создайте базу данных `workout_planner` и выполните следующий SQL-скрипт для создания таблиц:

```sql
CREATE TABLE workouts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  type VARCHAR(50) NOT NULL,
  date DATE NOT NULL,
  duration_minutes INTEGER NOT NULL,
  completed BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE exercises (
  id SERIAL PRIMARY KEY,
  workout_id INTEGER REFERENCES workouts(id) ON DELETE CASCADE,
  name VARCHAR(200) NOT NULL,
  sets INTEGER,
  reps INTEGER,
  weight_kg NUMERIC(6,2),
  order_index INTEGER DEFAULT 0
);
```
### 2. Запуск бэкенда
Откройте терминал, перейдите в папку server и установите зависимости:

bash
cd server
npm install
В файле src/db.ts укажите ваш пароль от PostgreSQL в строке подключения.
Запустите сервер:

bash
npm run dev
Сервер запустится на http://localhost:3000.

### 3. Запуск фронтенда
Откройте второй терминал, перейдите в папку client и установите зависимости:

bash
cd client
npm install
Запустите клиент:

bash
npm run dev
Приложение откроется по адресу http://localhost:5173.
