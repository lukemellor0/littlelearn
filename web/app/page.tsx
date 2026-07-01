import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="mb-12 text-center">
        <div className="mb-4 text-8xl">🎓</div>
        <h1 className="mb-3 text-6xl font-black text-white drop-shadow-lg">LittleLearn</h1>
        <p className="text-2xl font-semibold text-purple-200">Learn Letters & Numbers — the fun way!</p>
      </div>

      <div className="grid w-full max-w-3xl grid-cols-1 gap-6 md:grid-cols-3">
        <Link href="/letters" className="group">
          <div className="cursor-pointer rounded-3xl bg-white p-8 text-center shadow-2xl transition-all duration-200 group-hover:scale-105">
            <div className="mb-4 text-6xl">🔤</div>
            <h2 className="mb-2 text-2xl font-black text-purple-600">Letters</h2>
            <p className="font-semibold text-gray-500">A–Z with phonics, words & fun facts</p>
          </div>
        </Link>

        <Link href="/numbers" className="group">
          <div className="cursor-pointer rounded-3xl bg-white p-8 text-center shadow-2xl transition-all duration-200 group-hover:scale-105">
            <div className="mb-4 text-6xl">🔢</div>
            <h2 className="mb-2 text-2xl font-black text-blue-600">Numbers</h2>
            <p className="font-semibold text-gray-500">0–9 with counting & cool facts</p>
          </div>
        </Link>

        <Link href="/quiz" className="group">
          <div className="cursor-pointer rounded-3xl bg-white p-8 text-center shadow-2xl transition-all duration-200 group-hover:scale-105">
            <div className="mb-4 text-6xl">🧠</div>
            <h2 className="mb-2 text-2xl font-black text-green-600">Quiz!</h2>
            <p className="font-semibold text-gray-500">Test your knowledge with fun quizzes</p>
          </div>
        </Link>
      </div>

      <div className="mt-12 flex flex-wrap justify-center gap-4">
        {["A", "B", "C", "1", "2", "3", "🌟", "D", "E", "4", "5", "F"].map((item, i) => (
          <span
            key={item + i}
            className="select-none text-xl font-black text-white opacity-30"
            style={{ transform: `rotate(${((i * 15) % 30) - 15}deg)` }}
          >
            {item}
          </span>
        ))}
      </div>
    </main>
  );
}
