import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: "./src/models/*.js",
  out: "./drizzle",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});




// import 'dotenv/config';

// export default {
//   schema: './src/models/*.js',
//   out: './drizzle',
//   dialect: 'postgresql',
//   dbCredentials: {
//     url: process.env.DATABASE_URL,
//   },
// };