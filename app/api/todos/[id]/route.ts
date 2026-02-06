import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import { Todo, UpdateTodoInput } from '@/lib/types';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

type Params = { params: Promise<{ id: string }> };

// GET: 個別Todo取得
export async function GET(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM todos WHERE id = ?',
      [id]
    );

    if (rows.length === 0) {
      return NextResponse.json(
        { error: 'Todoが見つかりません' },
        { status: 404 }
      );
    }

    return NextResponse.json(rows[0] as Todo);
  } catch (error) {
    console.error('取得エラー:', error);
    return NextResponse.json(
      { error: 'データの取得に失敗しました' },
      { status: 500 }
    );
  }
}

// PUT: Todo更新
export async function PUT(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const body: UpdateTodoInput = await request.json();

    // 更新するフィールドを動的に構築
    const updates: string[] = [];
    const values: (string | null)[] = [];

    if (body.title !== undefined) {
      updates.push('title = ?');
      values.push(body.title);
    }
    if (body.description !== undefined) {
      updates.push('description = ?');
      values.push(body.description);
    }
    if (body.status !== undefined) {
      updates.push('status = ?');
      values.push(body.status);
    }
    if (body.priority !== undefined) {
      updates.push('priority = ?');
      values.push(body.priority);
    }
    if (body.due_date !== undefined) {
      updates.push('due_date = ?');
      values.push(body.due_date);
    }

    if (updates.length === 0) {
      return NextResponse.json(
        { error: '更新するデータがありません' },
        { status: 400 }
      );
    }

    values.push(id);

    const [result] = await pool.query<ResultSetHeader>(
      `UPDATE todos SET ${updates.join(', ')} WHERE id = ?`,
      values
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: 'Todoが見つかりません' },
        { status: 404 }
      );
    }

    // 更新後のTodoを取得して返す
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT * FROM todos WHERE id = ?',
      [id]
    );

    return NextResponse.json(rows[0] as Todo);
  } catch (error) {
    console.error('更新エラー:', error);
    return NextResponse.json(
      { error: 'Todoの更新に失敗しました' },
      { status: 500 }
    );
  }
}

// DELETE: Todo削除
export async function DELETE(request: NextRequest, { params }: Params) {
  try {
    const { id } = await params;
    const [result] = await pool.query<ResultSetHeader>(
      'DELETE FROM todos WHERE id = ?',
      [id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json(
        { error: 'Todoが見つかりません' },
        { status: 404 }
      );
    }

    return NextResponse.json({ message: '削除しました' });
  } catch (error) {
    console.error('削除エラー:', error);
    return NextResponse.json(
      { error: 'Todoの削除に失敗しました' },
      { status: 500 }
    );
  }
}
