'use client';

import { useState } from 'react';

export default function Playground() {
  // ここで色々試せます
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('');

  // API を叩いてみる実験
  const fetchTodos = async () => {
    const res = await fetch('/api/todos');
    const data = await res.json();
    console.log('取得したデータ:', data);
    setMessage(`${data.length}件のTodoを取得しました。コンソールを確認してください。`);
  };

  const testGet = async () => {
    const res = await fetch('/api/todos');
    const data = await res.json();
    console.log('GET /api/todos:', data);
  };

  const testPost = async () => {
    const res = await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'テストTodo' }),
    });
    const data = await res.json();
    console.log('POST /api/todos:', data);
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-8">実験場（Playground）</h1>

      {/* 実験1: useState */}
      <section className="mb-8 p-4 border rounded">
        <h2 className="text-xl font-semibold mb-4">実験1: useState</h2>
        <p>カウント: {count}</p>
        <button
          onClick={() => setCount(count + 1)}
          className="bg-blue-500 text-white px-4 py-2 rounded mr-2"
        >
          +1
        </button>
        <button
          onClick={() => setCount(0)}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          リセット
        </button>
      </section>

      {/* 実験2: fetch API */}
      <section className="mb-8 p-4 border rounded">
        <h2 className="text-xl font-semibold mb-4">実験2: fetch（API呼び出し）</h2>
        <button
          onClick={fetchTodos}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          /api/todos を叩いてみる
        </button>
        {message && <p className="mt-2 text-green-600">{message}</p>}
        <p className="mt-2 text-gray-500 text-sm">
          ブラウザの開発者ツール → Console タブで結果を確認
        </p>
      </section>

      {/* 実験3: GET と POST の違い */}
      <section className="mb-8 p-4 border rounded">
        <h2 className="text-xl font-semibold mb-4">実験3: GET と POST の違い</h2>
        <div className="flex gap-4">
          <button
            onClick={testGet}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            GET（取得）
          </button>
          <button
            onClick={testPost}
            className="bg-orange-500 text-white px-4 py-2 rounded"
          >
            POST（作成）
          </button>
        </div>
        <p className="mt-2 text-gray-500 text-sm">
          Consoleで結果を確認。POSTを押すとTodoが増えます。
        </p>
      </section>
    </div>
  );
}
