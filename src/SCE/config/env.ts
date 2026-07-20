import dotenv from "dotenv";

dotenv.config();

export const config = {
  url: process.env.SCE_CLOUD_TEST!,
  user: process.env.SCE_USER!,
  password: process.env.SCE_PASSWORD!,
};
