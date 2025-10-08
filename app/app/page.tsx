'use client'

import { useState } from 'react'
import useSWR from 'swr'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { ThumbsUp, Lightbulb } from 'lucide-react'

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function IdeaBoard() {
  const { data: ideas, mutate } = useSWR('/api/ideas', fetcher, { refreshInterval: 5000 });
  const [newIdea, setNewIdea] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIdea.trim()) return;

    await fetch('/api/ideas', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: newIdea }),
    });

    setNewIdea('');
    mutate();
  };

  const handleUpvote = async (id: number) => {
    await fetch(`/api/ideas/${id}/upvote`, {
      method: 'POST',
    });
    mutate();
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold">The Idea Board</h1>
        <p className="text-muted-foreground">Share your ideas anonymously and upvote the best ones.</p>
      </header>

      <Card className="max-w-2xl mx-auto mb-8">
        <CardContent className="p-6">
          <form onSubmit={handleSubmit} className="flex gap-4">
            <Input
              value={newIdea}
              onChange={(e) => setNewIdea(e.target.value)}
              placeholder="What's your next big idea? (Max 280 characters)"
              maxLength={280}
            />
            <Button type="submit">Share</Button>
          </form>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {ideas?.map((idea: any) => (
          <Card key={idea.id}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5 text-yellow-400" />
                <span>Idea #{idea.id}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{idea.text}</p>
            </CardContent>
            <CardFooter className="flex justify-between items-center">
              <Button variant="outline" onClick={() => handleUpvote(idea.id)}>
                <ThumbsUp className="h-4 w-4 mr-2" />
                Upvote
              </Button>
              <span className="font-bold text-lg">{idea.upvotes}</span>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}