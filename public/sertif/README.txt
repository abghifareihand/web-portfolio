PANDUAN MENYIMPAN SERTIFIKAT:
=============================
Simpan file sertifikat (format .png, .jpg, .webp, atau .pdf) ke dalam folder ini:
  public/sertif/

Contoh:
  public/sertif/flutter-bootcamp-alterra.png
  public/sertif/dicoding-flutter.pdf

Cara menambahkan ke src/data/portfolioData.js (array rawCertificatesData):
{
  id: "flutter-bootcamp-alterra",
  title: {
    en: "Flutter Mobile Development Bootcamp",
    id: "Bootcamp Pengembangan Mobile Flutter"
  },
  issuer: "Alterra Academy",
  issueDate: { en: "Dec 2022", id: "Des 2022" },
  credentialId: "CERT-123456", // Opsional (isi null jika tidak ada)
  image: "/sertif/flutter-bootcamp-alterra.png",
  credentialUrl: "https://verified.issuer.com/cert/123456" // Link verifikasi resmi penerbit
}
