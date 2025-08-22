// app/page.tsx
import WaitlistForm from "./components/WaitlistForm";

export default function ComingSoonPage() {
  return (
    <main className="min-h-screen bg-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-fit text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
          ✨Kita Launching Produk Apa Hayoo ??
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Mau tau serius, apa mau tau aja ? 😉 Daftar dulu deh... 😝✨✨
        </p>
        <WaitlistForm />
      </div>
    </main>
  );
}
