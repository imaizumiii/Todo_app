'use client';

import { useState } from 'react';
import { Todo } from '@/lib/types';

export default function DeletePage() {
  // どのTodoを削除するか
  const [targetId, setTargetId] = useState('');

  // 結果表示用
  const [targetTodo, setTargetTodo] = useState<Todo | null>(null);
  const [deleted, setDeleted] = useState(false);
  const [error, setError] = useState('');

  // ============================================
  // ステップ1: 削除対象のデータを確認する
  // GET /api/todos/[id]
  // SQL: SELECT * FROM todos WHERE id = ?
  // ============================================
  const fetchTodo = async () => {
    setError('');
    setTargetTodo(null);
    setDeleted(false);

    const res = await fetch(`/api/todos/${targetId}`);
    const data = await res.json();
    console.log(`GET /api/todos/${targetId} の結果:`, data);

    if (res.ok) {
      setTargetTodo(data);
    } else {
      setError(data.error);
    }
  };

  // ============================================
  // ステップ2: データを削除する
  // DELETE /api/todos/[id]
  // SQL: DELETE FROM todos WHERE id = ?
  // ============================================
  const deleteTodo = async () => {
    setError('');

    console.log(`DELETE /api/todos/${targetId} を実行`);

    // 1. APIにDELETEリクエストを送る
    const res = await fetch(`/api/todos/${targetId}`, {
      method: 'DELETE',  // DELETEメソッドを指定（bodyは不要）
    });

    // 2. レスポンスをJSONに変換
    const data = await res.json();
    console.log(`DELETE /api/todos/${targetId} の結果:`, data);

    // 3. 結果を表示
    if (res.ok) {
      setDeleted(true);
    } else {
      setError(data.error);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">DELETE（削除）</h1>
      <p className="text-gray-500 mb-6">
        DELETE /api/todos/[id] → DELETE FROM todos WHERE id = ?
      </p>

      {/* ステップ1: IDを指定して確認 */}
      <div className="bg-white p-6 rounded border mb-6">
        <h2 className="text-lg font-semibold mb-3">
          ステップ1: 削除するTodoを確認
        </h2>
        <div className="flex gap-2">
          <input
            type="number"
            value={targetId}
            onChange={(e) => setTargetId(e.target.value)}
            className="border rounded px-3 py-2 w-32"
            placeholder="ID"
            min="1"
          />
          <button
            onClick={fetchTodo}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            このIDのTodoを取得（GET）
          </button>
        </div>
      </div>

      {/* ステップ2: 確認して削除 */}
      {targetTodo && !deleted && (
        <div className="bg-white p-6 rounded border mb-6">
          <h2 className="text-lg font-semibold mb-3">
            ステップ2: 本当に削除しますか？
          </h2>
          <div className="bg-gray-50 p-4 rounded mb-4">
            <p>ID: {targetTodo.id}</p>
            <p>タイトル: {targetTodo.title}</p>
            <p>ステータス: {targetTodo.status}</p>
            <p>優先度: {targetTodo.priority}</p>
          </div>
          <button
            onClick={deleteTodo}
            className="w-full bg-red-500 text-white px-6 py-3 rounded text-lg"
          >
            削除する（DELETE）
          </button>
        </div>
      )}

      {/* エラー表示 */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded mb-4">
          エラー: {error}
        </div>
      )}

      {/* 削除完了 */}
      {deleted && targetTodo && (
        <div className="bg-red-50 border border-red-300 p-4 rounded">
          <h2 className="text-lg font-semibold mb-2 text-red-700">
            削除完了
          </h2>
          <p>ID: {targetTodo.id}「{targetTodo.title}」を削除しました。</p>
          <p className="text-sm text-gray-500 mt-2">
            このデータはDBから完全に消えています。
          </p>
        </div>
      )}

      <a href="/" className="inline-block mt-8 text-blue-500 underline">
        ← トップに戻る
      </a>
    </div>
  );
}
