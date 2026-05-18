import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-6">映画予約サイト</h1>
        <p className="text-neutral-400 mb-8">
          座席を選択してチケットを予約できます。
        </p>

        <Link
          href="/seats"
          className="inline-block rounded-lg bg-red-500 px-8 py-3 font-bold hover:bg-red-600 transition"
        >
          座席を選択する
        </Link>
      </div>
    </main>
  );
}