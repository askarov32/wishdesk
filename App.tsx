import { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function WishlistApp() {
  const [wishes, setWishes] = useState([]);
  const [text, setText] = useState('');
  const [forWhom, setForWhom] = useState('вдвоем');
  const [priority, setPriority] = useState('обычное');
  const [comment, setComment] = useState('');

  const handleAdd = () => {
    if (!text.trim()) return;
    const newWish = {
      id: Date.now(),
      text,
      forWhom,
      priority,
      comment,
      done: false,
    };
    setWishes([newWish, ...wishes]);
    setText('');
    setComment('');
  };

  const toggleDone = (id) => {
    setWishes(
      wishes.map(wish => wish.id === id ? { ...wish, done: !wish.done } : wish)
    );
  };

  return (
    <div className="p-4 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 text-center">💖 Наша доска желаний</h1>

      <div className="grid gap-2 mb-4">
        <Input
          placeholder="Что ты хочешь сделать?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Textarea
          placeholder="Комментарий (по желанию)"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />
        <div className="flex gap-2">
          <select value={forWhom} onChange={(e) => setForWhom(e.target.value)} className="rounded px-2 py-1 border">
            <option value="вдвоем">Вдвоем</option>
            <option value="для нее">Для неё</option>
            <option value="для него">Для него</option>
          </select>
          <select value={priority} onChange={(e) => setPriority(e.target.value)} className="rounded px-2 py-1 border">
            <option value="обычное">Обычное</option>
            <option value="важное">Важно</option>
            <option value="мечта">Мечта 💫</option>
          </select>
          <Button onClick={handleAdd}>Добавить</Button>
        </div>
      </div>

      <div className="grid gap-4">
        {wishes.map(wish => (
          <Card
            key={wish.id}
            className={`transition-all duration-300 ${wish.done ? 'opacity-50 line-through' : ''} border-l-4 ${
              wish.priority === 'важное' ? 'border-yellow-500' :
              wish.priority === 'мечта' ? 'border-pink-500' :
              'border-gray-300'
            }`}
          >
            <CardContent className="p-4">
              <div className="flex justify-between">
                <div className="text-lg font-medium">{wish.text}</div>
                <Button variant="outline" onClick={() => toggleDone(wish.id)}>
                  {wish.done ? '↩️' : '✅'}
                </Button>
              </div>
              <div className="text-sm text-gray-500">🎯 {wish.forWhom}</div>
              {wish.comment && (
                <div className="text-sm italic text-gray-600 mt-1">💬 {wish.comment}</div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}