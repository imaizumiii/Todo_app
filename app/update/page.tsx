'use client';

import { useState } from 'react';
import { Todo, TodoStatus, TodoPriority } from '@/lib/types';

export default function UpdatePage() {
  // どのTodoを更新するか
  const [targetId, setTargetId] = useState('');

  // 更新内容
  const [newTitle, setNewTitle] = useState('');
  const [newStatus, setNewStatus] = useState<TodoStatus>('未着手');
  const [newPriority, setNewPriority] = useState<TodoPriority>('中');

  // 結果表示用
  const [beforeTodo, setBeforeTodo] = useState<Todo | null>(null);
  const [afterTodo, setAfterTodo] = useState<Todo | null>(null);
  const [error, setError] = useState('');

  // ============================================
  // ステップ1: まず現在のデータを確認する
  // GET /api/todos/[id]
  // SQL: SELECT * FROM todos WHERE id = ?
  // ============================================
  const fetchTodo = async () => {
    setError('');
    setBeforeTodo(null);
    setAfterTodo(null);

    // 1. 指定したIDのTodoを取得
    const res = await fetch(`/api/todos/${targetId}`);
    const data = await res.json();
    console.log(`GET /api/todos/${targetId} の結果:`, data);

    if (res.ok) {
      setBeforeTodo(data);
      // 現在の値をフォームにセット
      setNewTitle(data.title);
      setNewStatus(data.status);
      setNewPriority(data.priority);
    } else {
      setError(data.error);
    }
  };

  // ============================================
  // ステップ2: データを更新する
  // PUT /api/todos/[id]
  // SQL: UPDATE todos SET title=?, status=?, priority=? WHERE id=?
  // ============================================
  const updateTodo = async () => {
    setError('');

    // 1. 送信するデータを準備（変更したいフィールドだけ）
    const bodyData = {
      title: newTitle,
      status: newStatus,
      priority: newPriority,
    };
    console.log('送信するデータ:', bodyData);

    // 2. APIにPUTリクエストを送る
    const res = await fetch(`/api/todos/${targetId}`, {
      method: 'PUT',                                // PUTメソッドを指定
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bodyData),
    });

    // 3. レスポンスをJSONに変換
    const data = await res.json();
    console.log(`PUT /api/todos/${targetId} の結果:`, data);

    // 4. 結果を表示
    if (res.ok) {
      setAfterTodo(data);
    } else {
      setError(data.error);
    }
  };

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">UPDATE（更新）</h1>
      <p className="text-gray-500 mb-6">
        PUT /api/todos/[id] → UPDATE todos SET ... WHERE id = ?
      </p>

      {/* ステップ1: IDを指定して現在のデータを取得 */}
      <div className="bg-white p-6 rounded border mb-6">
        <h2 className="text-lg font-semibold mb-3">
          ステップ1: 更新するTodoを選ぶ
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

      {/* ステップ2: 内容を変更して更新 */}
      {beforeTodo && (
        <div className="bg-white p-6 rounded border mb-6">
          <h2 className="text-lg font-semibold mb-3">
            ステップ2: 内容を変更して更新する
          </h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">タイトル</label>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">ステータス</label>
              <select
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value as TodoStatus)}
                className="w-full border rounded px-3 py-2"
              >
                <option value="未着手">未着手</option>
                <option value="進行中">進行中</option>
                <option value="完了">完了</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">優先度</label>
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as TodoPriority)}
                className="w-full border rounded px-3 py-2"
              >
                <option value="低">低</option>
                <option value="中">中</option>
                <option value="高">高</option>
              </select>
            </div>
            <button
              onClick={updateTodo}
              className="w-full bg-yellow-500 text-white px-6 py-3 rounded text-lg"
            >
              更新する（PUT）
            </button>
          </div>
        </div>
      )}

      {/* エラー表示 */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 p-4 rounded mb-4">
          エラー: {error}
        </div>
      )}

      {/* ビフォーアフターの表示 */}
      {afterTodo && beforeTodo && (
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-50 border p-4 rounded">
            <h3 className="font-semibold mb-2 text-gray-500">更新前</h3>
            <p>タイトル: {beforeTodo.title}</p>
            <p>ステータス: {beforeTodo.status}</p>
            <p>優先度: {beforeTodo.priority}</p>
          </div>
          <div className="bg-yellow-50 border border-yellow-400 p-4 rounded">
            <h3 className="font-semibold mb-2 text-yellow-700">更新後</h3>
            <p>タイトル: {afterTodo.title}</p>
            <p>ステータス: {afterTodo.status}</p>
            <p>優先度: {afterTodo.priority}</p>
            <p className="text-sm text-gray-400 mt-2">
              updated_at: {afterTodo.updated_at}
            </p>
          </div>
        </div>
      )}

      <a href="/" className="inline-block mt-8 text-blue-500 underline">
        ← トップに戻る
      </a>
    </div>
  );
}
