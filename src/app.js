import Fastify from "fastify";
import multipart from "@fastify/multipart";
import fs from "fs";
import path from "path";

const app = Fastify({ logger: true });

// Папка для хранения файлов
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Модуль загрузки
await app.register(multipart, {
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  }
});

// Маршрут загрузки файла
app.post("/upload", async (req, reply) => {
  const file = await req.file();

  if (!file) {
    return reply.code(400).send({ error: "Файл не получен" });
  }

  const filePath = path.join(uploadDir, file.filename);
  const writeStream = fs.createWriteStream(filePath);

  await file.file.pipe(writeStream);

  return {
    status: "ok",
    filename: file.filename,
    saved_as: filePath
  };
});

// Старт сервера
app.listen({ port: 3005 }, () => {
  console.log("Medical File Gateway running on port 3005");
});
