/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  // Pas de cache en memoire des pages prerendues : Next les relit sur le disque.
  // Les robots parcourent les 278 pages, et le cache gardait ~12 Mo de plus apres
  // deux passages, pour 1,6 ms gagnees par page (2,5 -> 4,1 ms en local, p50).
  cacheMaxMemorySize: 0,
  // `pg` charge des modules Node natifs : le bundler doit le laisser tranquille.
  serverExternalPackages: ["pg", "sharp"],
};

export default nextConfig;
