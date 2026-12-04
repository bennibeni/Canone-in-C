import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // La cartella del progetto è la radice: ignora il package-lock.json in C:\Users\torre
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
