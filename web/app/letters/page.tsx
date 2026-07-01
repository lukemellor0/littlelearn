import Link from "next/link";
import { getLetters } from "@/lib/api";

export default async function LettersPage() {
  const letters = await getLetters();

  return (
    <main className="min-h-screen p-6">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex items-center gap-4">
          <Link href="/" className="text-2xl text-white transition-opacity hover:opacity-75">
            ←
          </Link>
          <h1 className="text-4xl font-black text-white">The Alphabet 🔤</h1>
        </div>

        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7">
          {letters.map((letter) => (
            <Link key={letter.id} href={`/letters/${letter.id}`}>
              <div
                className="cursor-pointer rounded-2xl p-4 text-center shadow-lg transition-all duration-200 hover:scale-110"
                style={{ backgroundColor: letter.color }}
              >
                <div className="mb-1 text-3xl">{letter.emoji}</div>
                <div className="text-2xl font-black text-white drop-shadow">{letter.letter}</div>
                <div className="text-xs font-semibold text-white opacity-80">{letter.word}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
