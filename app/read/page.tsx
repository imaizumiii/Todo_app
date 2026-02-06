'use client';

import { useState } from 'react';
import { Todo } from '@/lib/types';

export default function ReadPage() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loaded, setLoaded] = useState(false);

  // ============================================
  // GET /api/todos を呼び出す
  // SQL: SELECT * FROM todos ORDER BY created_at DESC
  // ============================================
  const fetchTodos = async () => {
    // 1. APIにGETリクエストを送る
    const res = await fetch('/api/todos');

    // 2. レスポンスをJSONに変換
    const data = await res.json();

    // 3. 取得したデータをstateにセット → 画面が再描画される
    setTodos(data);
    setLoaded(true);

    // コンソールでも確認
    console.log('GET /api/todos の結果:', data);
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">READ（読み取り）</h1>
      <p className="text-gray-500 mb-6">
        GET /api/todos → SELECT * FROM todos
      </p>

      {/* ボタンを押すとfetchTodosが実行される */}
      <button
        onClick={fetchTodos}
        className="bg-blue-500 text-white px-6 py-3 rounded text-lg mb-6"
      >
        Todoを取得する（GET）
      </button>

      {/* 取得結果の表示 */}
      {loaded && (
        <div>
          <h2 className="text-lg font-semibold mb-2">
            取得結果: {todos.length}件
          </h2>

          {todos.length === 0 ? (
            <p className="text-gray-500">Todoがありません</p>
          ) : (
            <ul className="space-y-3">
              {todos.map((todo) => (
                <li key={todo.id} className="border p-4 rounded bg-white">
                  <p className="font-medium">ID: {todo.id}</p>
                  <p>タイトル: {todo.title}</p>
                  <p>ステータス: {todo.status}</p>
                  <p>優先度: {todo.priority}</p>
                  <p className="text-sm text-gray-400">
                    作成日時: {todo.created_at}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <a href="/" className="inline-block mt-8 text-blue-500 underline">
        ← トップに戻る
      </a>
    </div>
  );
}
