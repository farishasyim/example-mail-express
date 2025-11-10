import dotenv from "dotenv";

dotenv.config();

export default {
  port: process.env.PORT ?? 3000,
  locale: process.env.LOCALE ?? "utc",
  mode: process.env.MODE ?? "development",
  mailName: process.env.MAIL_NAME ?? "",
  mailPassword: process.env.MAIL_PASSWORD ?? "",
};
