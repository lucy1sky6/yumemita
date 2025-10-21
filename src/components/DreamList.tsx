'use client';

import { useState } from 'react';

interface Dream {
  id: string;
  content: string;
  interpretation: string;
  date: string;
}

export default function DreamList() {
  const [dreams, setDreams] = useState<Dream[]>([]);

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-semibold mb-4 text-purple-800">
        過去の夢の記録
      </h2>
      {dreams.length === 0 ? (
        <p className="text-gray-500 text-center py-4">
          まだ夢の記録がありません。夢を入力して解釈を始めましょう。
        </p>
      ) : (
        <div className="space-y-4">
          {dreams.map((dream) => (
            <div
              key={dream.id}
              className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow"
            >
              <p className="text-gray-600 mb-2">{dream.content}</p>
              <div className="border-t pt-2 mt-2">
                <p className="text-purple-700 font-medium">解釈:</p>
                <p className="text-gray-700">{dream.interpretation}</p>
              </div>
              <p className="text-sm text-gray-500 mt-2">{dream.date}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
} 