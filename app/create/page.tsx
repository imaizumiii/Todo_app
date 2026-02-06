'use client';

import { useState } from 'react';
import { Todo, TodoPriority } from '@/lib/types';

export default function CreatePage() {
  // フォーム入力用のstate
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<TodoPriority>('中');
  const [dueDate, setDueDate] = useState('');

  // 結果表示用のstate
  const [createdTodo, setCreatedTodo] = useState<Todo | null>(null);
  const [error, setError] = useState('');

  // ============================================
  // POST /api/todos を呼び出す
  // SQL: INSERT INTO todos (title, description, status, priority, due_date)
  //      VALUES (?, ?, ?, ?, ?)
  // ============================================
  const createTodo = async () => {
    setError('');
    setCreatedTodo(null);

    // 1. 送信するデータを準備
    const bodyData = {
      title: title,
      description: description || undefined,
      priority: priority,
      due_date: dueDate || undefined,
    };
    console.log('送信するデータ:', bodyData);

    // 2. APIにPOSTリクエストを送る
    const res = await fetch('/api/todos', {
      method: 'POST',                              // HTTPメソッドを指定
      headers: { 'Content-Type': 'application/json' }, // JSON形式で送ると宣言
      body: JSON.stringify(bodyData),               // オブジェクト → JSON文字列に変換
    });

    // 3. レスポンスをJSONに変換
    const data = await res.json();
    console.log('POST /api/todos の結果:', data);

    // 4. 成功 or 失敗で分岐
    if (res.ok) {
      setCreatedTodo(data);  // 作成されたTodoを表示
      // フォームリセット
      setTitle('');
      setDescription('');
      setPriority('中');
      setDueDate('');
    } else {
      setError(data.error);  // エラーメッセージを表示
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">CREATE（作成）</h1>
      <p className="text-gray-500 mb-6">
        POST /api/todos → INSERT INTO todos VALUES (...)
      </p>

      {/* 入力フォーム */}
      <div className="space-y-4 bg-white p-6 rounded border mb-6">
        <div>
          <label className="block text-sm font-medium mb-1">
            タイトル（必須）
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded px-3 py-2"
            placeholder="例: 牛乳を買う"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            説明（任意）
          </label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded px-3 py-2"
            placeholder="例: スーパーで低脂肪乳"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            優先度
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as TodoPriority)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="低">低</option>
            <option value="中">中</option>
            <option value="高">高</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">
            期限日（任意）
          </label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full border rounded px-3 py-2"
          />
        </div>
        <button
          onClick={createTodo}
          className="w-full bg-green-500 text-white px-6 py-3 rounded text-lg"
        >
          Todoを作成する（POST）
        </button>
      </div>

      {/* エラー表示 */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded mb-4">
          エラー: {error}
        </div>
      )}

      {/* 作成結果の表示 */}
      {createdTodo && (
        <div className="bg-green-50 border border-green-400 p-4 rounded">
          <h2 className="text-lg font-semibold mb-2 text-green-700">
            作成成功！
          </h2>
          <p>ID: {createdTodo.id}（自動生成）</p>
          <p>タイトル: {createdTodo.title}</p>
          <p>ステータス: {createdTodo.status}（デフォルト値）</p>
          <p>優先度: {createdTodo.priority}</p>
          <p>作成日時: {createdTodo.created_at}（自動生成）</p>
        </div>
      )}

      <a href="/" className="inline-block mt-8 text-blue-500 underline">
        ← トップに戻る
      </a>
    </div>
  );
}
