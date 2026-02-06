// Todoの型定義（MySQLテーブル構造に対応）
export type TodoStatus = '未着手' | '進行中' | '完了';
export type TodoPriority = '低' | '中' | '高';

export interface Todo {
  id: number;
  title: string;
  description: string | null;
  status: TodoStatus;
  priority: TodoPriority;
  due_date: string | null;  // DATE型は文字列として受け取る
  created_at: string;
  updated_at: string;
}

// 新規作成用の型（id, created_at, updated_atは自動生成）
export interface CreateTodoInput {
  title: string;
  description?: string;
  status?: TodoStatus;
  priority?: TodoPriority;
  due_date?: string;
}

// 更新用の型（すべてオプショナル）
export interface UpdateTodoInput {
  title?: string;
  description?: string;
  status?: TodoStatus;
  priority?: TodoPriority;
  due_date?: string;
}
