🏥 Medical File Gateway

Medical File Gateway — это Node.js + Fastify сервис для безопасной загрузки, проверки и хранения медицинских файлов. Он работает как цифровой "архив" для фотографий, PDF и других документов, обеспечивая контроль MIME-типа, ограничение размера и безопасное хранение.

⚡ Возможности

Загрузка файлов через HTTP POST

Проверка типа файла (MIME)

Ограничение размера загружаемых файлов

Безопасное локальное хранение

Лёгкий и быстрый Fastify backend

🛠 Технологии

Node.js 24+

Fastify 5.x

@fastify/multipart

Nodemon для разработки

🚀 Быстрый старт

Клонируем репозиторий:

git clone https://github.com/rolloerro/Medical-File-Gateway.git
cd Medical-File-Gateway

Устанавливаем зависимости:

npm install

Запускаем в dev режиме:

npm run dev

Сервер будет слушать по адресу: http://localhost:3005

📁 Структура проекта
/src           # исходники
/uploads       # загруженные файлы
package.json   # зависимости
Dockerfile     # контейнеризация
.env.example   # пример переменных окружения
📝 Использование API

POST /upload — загружает файл

Пример:

curl -F "file=@/path/to/file.pdf" http://localhost:3005/upload

Ответ:

{
  "status": "ok",
  "filename": "file.pdf",
  "size": 12345
}
🧩 Разработка и деплой

Для разработки: npm run dev (nodemon)

Для продакшена: node src/app.js или через Docker

Docker: docker build -t medical-file-gateway . && docker run -p 3005:3005 medical-file-gateway

⚖ Лицензия

MIT © MSL72Rph
