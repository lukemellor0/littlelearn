import Link from "next/link";
import { getLetter, getLetters } from "@/lib/api";

export async function generateStaticParams() {
  const letters = await getLetters();
  return letters.map((letter) => ({ id: letter.id }));
}

export default async function LetterDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const letter = await getLetter(id);

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const idx = alphabet.indexOf(letter.letter);
  const prev = idx > 0 ? alphabet[idx - 1] : null;
  const next = idx < 25 ? alphabet[idx + 1] : null;

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="mb-6 flex justify-between">
          <Link href="/letters" className="text-lg font-bold text-white hover:opacity-75">
            ← All Letters
          </Link>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="p-12 text-center" style={{ backgroundColor: letter.color }}>
            <div className="mb-4 text-8xl">{letter.emoji}</div>
            <div className="text-9xl font-black text-white drop-shadow-lg">{letter.letter}</div>
            <div className="mt-2 text-3xl font-bold text-white opacity-90">/{letter.phonetic}/</div>
          </div>

          <div className="p-8">
            <div className="mb-6">
              <div className="mb-1 text-sm font-bold tracking-wider text-gray-400 uppercase">Sounds like</div>
              <div className="text-xl font-bold text-gray-700">{letter.sound}</div>
            </div>

            <div className="mb-6">
              <div className="mb-1 text-sm font-bold tracking-wider text-gray-400 uppercase">Example word</div>
              <div className="text-3xl font-black" style={{ color: letter.color }}>
                {letter.emoji} {letter.word}
              </div>
            </div>

            <div className="rounded-2xl border-2 border-yellow-200 bg-yellow-50 p-4">
              <div className="mb-1 text-sm font-bold text-yellow-600">⭐ Fun Fact</div>
              <div className="font-semibold text-gray-700">{letter.funFact}</div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-between">
          {prev ? (
            <Link href={`/letters/${prev}`} className="rounded-2xl bg-white/20 px-6 py-3 font-black text-white transition-all hover:bg-white/30">
              ← {prev}
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link href={`/letters/${next}`} className="rounded-2xl bg-white/20 px-6 py-3 font-black text-white transition-all hover:bg-white/30">
              {next} →
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </main>
  );
}
