import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { Todo, CreateTodoInput } from '@/lib/types';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

// GET: Todo一覧取得
export async function GET() {
  try {
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM todos ORDER BY created_at DESC'
    );
    return NextResponse.json(rows as Todo[]);
  } catch (error) {
    console.error('データ取得エラー:', error);
    return NextResponse.json(
      { error: 'データの取得に失敗しました' },
      { status: 500 }
    );
  }
}

// POST: 新規Todo作成
export async function POST(request: NextRequest) {
  try {
    const body: CreateTodoInput = await request.json();

    // バリデーション
    if (!body.title || body.title.trim() === '') {
      return NextResponse.json(
        { error: 'タイトルは必須です' },
        { status: 400 }
      );
    }

    const [result] = await pool.query<ResultSetHeader>(
      `INSERT INTO todos (title, description, status, priority, due_date)
       VALUES (?, ?, ?, ?, ?)`,
      [
        body.title,
        body.description || null,
        body.status || '未着手',
        body.priority || '中',
        body.due_date || null,
      ]
    );

    // 作成したTodoを取得して返す
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM todos WHERE id = ?',
      [result.insertId]
    );

    return NextResponse.json(rows[0] as Todo, { status: 201 });
  } catch (error) {
    console.error('作成エラー:', error);
    return NextResponse.json(
      { error: 'Todoの作成に失敗しました' },
      { status: 500 }
    );
  }
}
