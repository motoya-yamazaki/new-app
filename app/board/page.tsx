'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';

interface Message {
  id: string;
  content: string;
  created_at: string;
}

export default function BoardPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // メッセージを取得
  const fetchMessages = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setMessages(data || []);
    } catch (error) {
      console.error('Error fetching messages:', error);
      alert('メッセージの取得に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  // メッセージを投稿
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    setIsSubmitting(true);
    try {
      const messageToInsert = {
        id: crypto.randomUUID(),
        content: newMessage.trim(),
        created_at: new Date().toISOString(),
      };

      const { error } = await supabase
        .from('messages')
        .insert([messageToInsert]);

      if (error) throw error;

      setNewMessage('');
      await fetchMessages();
    } catch (error) {
      console.error('Error posting message:', error);
      alert('メッセージの投稿に失敗しました');
    } finally {
      setIsSubmitting(false);
    }
  };

  // リアルタイム更新を設定
  useEffect(() => {
    fetchMessages();

    const channel = supabase
      .channel('messages-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'messages',
        },
        () => {
          fetchMessages();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 py-8 px-4">
      <div className="mx-auto max-w-4xl">
        <h1 className="mb-8 text-center text-4xl font-bold text-white drop-shadow-[0_0_25px_rgba(255,255,255,0.8)]">
          掲示板
        </h1>

        {/* 投稿フォーム */}
        <form
          onSubmit={handleSubmit}
          className="mb-8 rounded-lg bg-black/40 p-6 backdrop-blur-md ring-1 ring-white/10"
        >
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="メッセージを入力してください..."
            className="w-full rounded-lg bg-white/10 px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-sky-400"
            rows={4}
            disabled={isSubmitting}
          />
          <button
            type="submit"
            disabled={isSubmitting || !newMessage.trim()}
            className="mt-4 w-full rounded-lg bg-sky-500 px-6 py-3 font-semibold text-white transition hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting ? '投稿中...' : '投稿する'}
          </button>
        </form>

        {/* メッセージ一覧 */}
        <div className="space-y-4">
          {loading ? (
            <div className="text-center text-white/60">読み込み中...</div>
          ) : messages.length === 0 ? (
            <div className="rounded-lg bg-black/40 p-8 text-center text-white/60 backdrop-blur-md ring-1 ring-white/10">
              まだメッセージがありません。最初のメッセージを投稿してみましょう！
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className="rounded-lg bg-black/40 p-6 backdrop-blur-md ring-1 ring-white/10 transition hover:bg-black/50"
              >
                <p className="mb-2 whitespace-pre-wrap text-white">
                  {message.content}
                </p>
                <p className="text-xs text-white/40">
                  {new Date(message.created_at).toLocaleString('ja-JP')}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
