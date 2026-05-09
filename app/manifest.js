export default function manifest() {
  return {
    name: "Shinakamana",
    short_name: "Shinakamana",
    description:
      "Temukan anime favoritmu dan nikmati rekomendasi terbaik dari kami!",
    start_url: "/",
    theme_color: "#202040",
    background_color: "#202040",
    display: "standalone",
    icons: [
      {
        src: "/web-app-manifest-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/web-app-manifest-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
