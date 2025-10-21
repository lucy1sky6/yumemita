import DreamForm from '@/components/DreamForm';

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center neon-text">
          夢解釈 AI
        </h1>
        <p className="text-lg mb-12 text-center text-gray-300">
          あなたの夢を入力してください。AIが夢の意味を解釈します。
        </p>
        <div className="glass-card neon-border">
          <DreamForm />
        </div>
      </div>
    </main>
  );
}
