import Link from "next/link";
import { getNumbers } from "@/lib/api";

export default async function NumbersPage() {
  const numbers = await getNumbers();

  return (
    <main className="min-h-screen p-6">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 flex items-center gap-4">
          <Link href="/" className="text-2xl text-white transition-opacity hover:opacity-75">
            ←
          </Link>
          <h1 className="text-4xl font-black text-white">Numbers 🔢</h1>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {numbers.map((num) => (
            <Link key={num.id} href={`/numbers/${num.id}`}>
              <div
                className="cursor-pointer rounded-3xl p-6 text-center shadow-lg transition-all duration-200 hover:scale-110"
                style={{ backgroundColor: num.color }}
              >
                <div className="text-5xl font-black text-white drop-shadow">{num.number}</div>
                <div className="my-2 text-4xl">{num.emoji}</div>
                <div className="text-sm font-bold text-white opacity-90">{num.word}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
