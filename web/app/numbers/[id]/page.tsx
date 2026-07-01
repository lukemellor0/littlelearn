import Link from "next/link";
import { getNumber, getNumbers } from "@/lib/api";

export async function generateStaticParams() {
  const numbers = await getNumbers();
  return numbers.map((number) => ({ id: number.id }));
}

export default async function NumberDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const num = await getNumber(id);
  const prev = num.number > 0 ? String(num.number - 1) : null;
  const next = num.number < 9 ? String(num.number + 1) : null;

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="mb-6">
          <Link href="/numbers" className="text-lg font-bold text-white hover:opacity-75">
            ← All Numbers
          </Link>
        </div>

        <div className="overflow-hidden rounded-3xl bg-white shadow-2xl">
          <div className="p-12 text-center" style={{ backgroundColor: num.color }}>
            <div className="text-9xl font-black text-white drop-shadow-lg">{num.number}</div>
            <div className="mt-2 text-3xl font-black text-white opacity-90">{num.word}</div>
          </div>

          <div className="p-8">
            {num.items.length > 0 && (
              <div className="mb-6">
                <div className="mb-3 text-sm font-bold tracking-wider text-gray-400 uppercase">Count them!</div>
                <div className="flex flex-wrap gap-2 text-4xl">
                  {num.items.map((item, index) => (
                    <span key={`${item}-${index}`} className="cursor-default select-none transition-transform hover:scale-125">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl border-2 border-yellow-200 bg-yellow-50 p-4">
              <div className="mb-1 text-sm font-bold text-yellow-600">⭐ Fun Fact</div>
              <div className="font-semibold text-gray-700">{num.funFact}</div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-between">
          {prev !== null ? (
            <Link href={`/numbers/${prev}`} className="rounded-2xl bg-white/20 px-6 py-3 font-black text-white transition-all hover:bg-white/30">
              ← {prev}
            </Link>
          ) : (
            <div />
          )}
          {next !== null ? (
            <Link href={`/numbers/${next}`} className="rounded-2xl bg-white/20 px-6 py-3 font-black text-white transition-all hover:bg-white/30">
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
