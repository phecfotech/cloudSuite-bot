import dotenv from "dotenv";

dotenv.config();

export const config = {
  url: process.env.WOS_URL!,
  user: process.env.WOS_USER!,
  password: process.env.WOS_PASSWORD!,
};
