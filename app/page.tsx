export default function Home() {
  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">CRUD学習アプリ</h1>
      <p className="text-gray-500 mb-8">
        各ページでCRUD操作を個別に体験できます。
        ブラウザのConsole（F12）を開いて実行してください。
      </p>

      <div className="space-y-4">
        <a href="/create" className="block bg-green-500 text-white p-6 rounded-lg text-lg font-semibold hover:bg-green-600">
          CREATE（作成）
          <span className="block text-sm font-normal mt-1">
            POST → INSERT INTO todos ...
          </span>
        </a>

        <a href="/read" className="block bg-blue-500 text-white p-6 rounded-lg text-lg font-semibold hover:bg-blue-600">
          READ（読み取り）
          <span className="block text-sm font-normal mt-1">
            GET → SELECT * FROM todos
          </span>
        </a>

        <a href="/update" className="block bg-yellow-500 text-white p-6 rounded-lg text-lg font-semibold hover:bg-yellow-600">
          UPDATE（更新）
          <span className="block text-sm font-normal mt-1">
            PUT → UPDATE todos SET ... WHERE id = ?
          </span>
        </a>

        <a href="/delete" className="block bg-red-500 text-white p-6 rounded-lg text-lg font-semibold hover:bg-red-600">
          DELETE（削除）
          <span className="block text-sm font-normal mt-1">
            DELETE → DELETE FROM todos WHERE id = ?
          </span>
        </a>

        <a href="/playground" className="block bg-gray-500 text-white p-6 rounded-lg text-lg font-semibold hover:bg-gray-600">
          Playground（実験場）
          <span className="block text-sm font-normal mt-1">
            自由にコードを試す場所
          </span>
        </a>
      </div>
    </div>
  );
}
