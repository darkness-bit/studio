"use client";

import { useState, useRef, useEffect, useTransition } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle, Send, X, Bot, User, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { registrationAssistant, type RegistrationAssistantOutput } from '@/ai/flows/registration-assistant';
import { useToast } from '@/hooks/use-toast';

interface Message {
    id: number;
    role: 'user' | 'assistant';
    content: string;
}

export function ChatAssistant() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, role: 'assistant', content: "Hello! I'm here to help you with the registration process. How can I assist you today?" }
    ]);
    const [input, setInput] = useState('');
    const [isPending, startTransition] = useTransition();
    const scrollAreaRef = useRef<HTMLDivElement>(null);
    const { toast } = useToast();

    useEffect(() => {
        if (isOpen && scrollAreaRef.current) {
          setTimeout(() => {
            if(scrollAreaRef.current) {
              scrollAreaRef.current.scrollTo({
                  top: scrollAreaRef.current.scrollHeight,
                  behavior: 'smooth'
              });
            }
          }, 100);
        }
    }, [messages, isOpen]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isPending) return;

        const userMessage: Message = { id: Date.now(), role: 'user', content: input };
        setMessages(prev => [...prev, userMessage]);
        const question = input;
        setInput('');

        startTransition(async () => {
            try {
                const result: RegistrationAssistantOutput = await registrationAssistant({ question });
                const assistantMessage: Message = { id: Date.now() + 1, role: 'assistant', content: result.answer };
                setMessages(prev => [...prev, assistantMessage]);
            } catch (error) {
                console.error("AI Assistant Error:", error);
                const errorMessage: Message = { id: Date.now() + 1, role: 'assistant', content: "Sorry, I couldn't process that request. Please try again." };
                setMessages(prev => [...prev.filter(m => m.id !== userMessage.id), errorMessage]);
                toast({
                    variant: "destructive",
                    title: "AI Error",
                    description: "There was a problem communicating with the assistant.",
                });
            }
        });
    };

    return (
        <>
            <div className="fixed bottom-6 right-6 z-50">
                <Button
                    onClick={() => setIsOpen(!isOpen)}
                    size="icon"
                    className="rounded-full w-16 h-16 bg-primary hover:bg-primary/90 shadow-lg"
                    aria-label="Toggle chat assistant"
                >
                    {isOpen ? <X className="h-8 w-8" /> : <MessageCircle className="h-8 w-8" />}
                </Button>
            </div>

            {isOpen && (
                <div className="fixed bottom-24 right-6 z-50">
                    <Card className="w-80 h-[28rem] flex flex-col shadow-2xl animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-4 duration-300">
                        <CardHeader className="flex flex-row items-center justify-between p-4 border-b">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Bot className="text-primary" />
                                AI Assistant
                            </CardTitle>
                             <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="h-6 w-6">
                                <X className="h-4 w-4" />
                            </Button>
                        </CardHeader>
                        <CardContent className="p-0 flex-1 flex flex-col">
                            <ScrollArea className="flex-1 p-4" >
                              <div className="space-y-4" ref={scrollAreaRef}>
                                  {messages.map((msg) => (
                                      <div key={msg.id} className={cn(
                                          "flex gap-2 text-sm",
                                          msg.role === 'user' ? 'justify-end' : 'justify-start'
                                      )}>
                                          {msg.role === 'assistant' && <Bot className="w-5 h-5 text-primary shrink-0" />}
                                          <div className={cn(
                                              "rounded-lg px-3 py-2 max-w-[80%]",
                                              msg.role === 'user'
                                                  ? "bg-primary text-primary-foreground"
                                                  : "bg-muted"
                                          )}>
                                              {msg.content}
                                          </div>
                                          {msg.role === 'user' && <User className="w-5 h-5 text-primary shrink-0" />}
                                      </div>
                                  ))}
                                  {isPending && (
                                      <div className="flex gap-2 text-sm justify-start">
                                          <Bot className="w-5 h-5 text-primary shrink-0" />
                                          <div className="rounded-lg px-3 py-2 bg-muted flex items-center">
                                              <Loader2 className="w-4 h-4 animate-spin"/>
                                          </div>
                                      </div>
                                  )}
                              </div>
                            </ScrollArea>
                            <form onSubmit={handleSubmit} className="p-4 border-t flex items-center gap-2">
                                <Input
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    placeholder="Ask a question..."
                                    disabled={isPending}
                                    className="flex-1"
                                />
                                <Button type="submit" size="icon" disabled={isPending || !input.trim()}>
                                    <Send className="h-4 w-4" />
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            )}
        </>
    );
}
