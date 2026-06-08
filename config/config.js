import { config } from "dotenv";

config();



const _conf = {
  cloudinary_api_key : process.env.api_key,
  cloudinary_api_secret : process.env.api_secret,
  cloudinary_cloud_name : process.env.cloud_name,
  JWT_SECRET : process.env.JWT_SECRET
}

export const conf = Object.freeze(_conf);