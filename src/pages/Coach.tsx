import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const quickActions = [
  "Create a workout plan for me",
  "What should I eat today?",
  "How to improve my endurance?",
  "Suggest a 15-min stretching routine",
];

const Coach = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hey! 💪 I'm your AI Fitness Coach. I can help you with personalized workout plans, diet suggestions, form tips, and motivation. What would you like to work on today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const simulateResponse = (userMsg: string) => {
    setIsTyping(true);
    setTimeout(() => {
      const responses: Record<string, string> = {
        "Create a workout plan for me": `Here's your personalized plan for today:\n\n🏋️ **Full Body Workout** (35 min)\n\n1. **Warm-up** — 5 min light jog\n2. **Squats** — 3×12 reps\n3. **Push-ups** — 3×15 reps\n4. **Lunges** — 3×10 each leg\n5. **Plank** — 3×45 sec\n6. **Burpees** — 3×8 reps\n7. **Cool-down stretch** — 5 min\n\nThis targets all major muscle groups and burns ~300 calories! Want me to adjust the intensity?`,
        "What should I eat today?": `Based on your activity level, here's a balanced meal plan:\n\n🍳 **Breakfast**: Oatmeal with berries & almonds (350 cal)\n🥗 **Lunch**: Grilled chicken salad with quinoa (450 cal)\n🍌 **Snack**: Greek yogurt with honey (150 cal)\n🥩 **Dinner**: Salmon with roasted vegetables (500 cal)\n\nTotal: ~1,450 cal | Protein: 120g | Carbs: 150g | Fat: 45g\n\nShall I adjust for specific dietary preferences?`,
        "How to improve my endurance?": `Great goal! Here are my top tips for building endurance:\n\n1. **Progressive Overload** — Gradually increase workout duration by 10% weekly\n2. **Interval Training** — Alternate between high and low intensity\n3. **Consistency** — Aim for 4-5 sessions per week\n4. **Nutrition** — Focus on complex carbs for sustained energy\n5. **Rest** — Quality sleep is essential for recovery\n\nWant me to create a 4-week endurance program?`,
        "Suggest a 15-min stretching routine": `Here's a quick stretch routine:\n\n🧘 **15-Min Recovery Stretch**\n\n1. Neck rolls — 1 min\n2. Shoulder circles — 1 min\n3. Cat-cow stretch — 2 min\n4. Standing quad stretch — 2 min\n5. Hamstring stretch — 2 min\n6. Hip flexor stretch — 2 min\n7. Seated spinal twist — 2 min\n8. Child's pose — 2 min\n9. Deep breathing — 1 min\n\nPerfect for post-workout recovery! 🙏`,
      };

      const reply = responses[userMsg] ||
        `That's a great question! Based on your fitness profile, I'd recommend focusing on consistency and progressive overload. Here are a few tips:\n\n1. Track your workouts daily\n2. Stay hydrated (8+ cups/day)\n3. Get 7-8 hours of sleep\n4. Mix cardio with strength training\n\nWant me to dive deeper into any of these areas?`;

      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      setIsTyping(false);
    }, 1500);
  };

  const sendMessage = (text?: string) => {
    const msg = text || input.trim();
    if (!msg) return;
    setMessages((prev) => [...prev, { role: "user", content: msg }]);
    setInput("");
    simulateResponse(msg);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-display font-bold text-sm">AI Fitness Coach</h1>
            <p className="text-[10px] text-primary">Online • Powered by AI</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
              msg.role === "assistant" ? "gradient-primary" : "bg-secondary"
            }`}>
              {msg.role === "assistant" ? <Bot className="w-3.5 h-3.5 text-primary-foreground" /> : <User className="w-3.5 h-3.5 text-muted-foreground" />}
            </div>
            <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
              msg.role === "user"
                ? "gradient-primary text-primary-foreground rounded-tr-sm"
                : "bg-secondary text-secondary-foreground rounded-tl-sm"
            }`}>
              {msg.content}
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex gap-2">
            <div className="w-7 h-7 rounded-full gradient-primary flex items-center justify-center">
              <Bot className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <div className="bg-secondary rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick Actions */}
      {messages.length <= 1 && (
        <div className="px-4 pb-2 flex gap-2 overflow-x-auto no-scrollbar">
          {quickActions.map((qa) => (
            <button
              key={qa}
              onClick={() => sendMessage(qa)}
              className="whitespace-nowrap text-[10px] font-medium px-3 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
            >
              {qa}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="px-4 py-3 border-t border-border">
        <form
          onSubmit={(e) => { e.preventDefault(); sendMessage(); }}
          className="flex gap-2"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your AI coach..."
            className="bg-secondary border-border text-sm"
          />
          <Button type="submit" size="icon" className="gradient-primary shrink-0" disabled={!input.trim() || isTyping}>
            <Send className="w-4 h-4 text-primary-foreground" />
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Coach;
