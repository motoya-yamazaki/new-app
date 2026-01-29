# Supabase データベース設定

掲示板機能を使用するには、Supabaseで以下のテーブルを作成する必要があります。

## テーブル作成手順

1. Supabaseダッシュボード（https://supabase.com/dashboard）にログイン
2. プロジェクトを選択
3. 左メニューから「SQL Editor」を開く
4. 以下のSQLを実行：

```sql
-- messagesテーブルを作成
CREATE TABLE messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Row Level Security (RLS) を有効化
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- 全員が読み取り可能にする
CREATE POLICY "Anyone can read messages"
  ON messages FOR SELECT
  USING (true);

-- 全員が投稿可能にする
CREATE POLICY "Anyone can insert messages"
  ON messages FOR INSERT
  WITH CHECK (true);
```

## リアルタイム更新を有効化

1. Supabaseダッシュボードで「Database」→「Replication」を開く
2. `messages` テーブルの「Enable」をクリックしてリアルタイム更新を有効化

これで掲示板機能が使用可能になります！
