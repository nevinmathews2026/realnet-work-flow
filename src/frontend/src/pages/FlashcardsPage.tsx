import type { FlashcardDeck } from "@/backend";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useAddCard,
  useAddDeck,
  useDecks,
  useDeleteDeck,
} from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  LayersIcon,
  Plus,
  RotateCcw,
  Shuffle,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type ViewMode = "decks" | "deck-detail" | "study";

interface StudyCard {
  id: bigint;
  front: string;
  back: string;
}

function shuffleArray<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function FlashcardsPage() {
  const { data: decks = [], isLoading } = useDecks();
  const addDeckMutation = useAddDeck();
  const addCardMutation = useAddCard();
  const deleteDeckMutation = useDeleteDeck();

  const [view, setView] = useState<ViewMode>("decks");
  const [deckName, setDeckName] = useState("");
  const [activeDeckId, setActiveDeckId] = useState<bigint | null>(null);
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [studyCards, setStudyCards] = useState<StudyCard[]>([]);
  const [masteredSet, setMasteredSet] = useState<Set<bigint>>(new Set());

  const activeDeck: FlashcardDeck | null =
    activeDeckId != null
      ? (decks.find((d) => d.id === activeDeckId) ?? null)
      : null;
  const cards: StudyCard[] = activeDeck?.cards ?? [];
  const masteredCount = cards.filter((c) => masteredSet.has(c.id)).length;

  const handleAddDeck = () => {
    if (!deckName.trim()) return;
    addDeckMutation.mutate(deckName.trim());
    setDeckName("");
    toast.success("Deck created");
  };

  const handleDeleteDeck = (id: bigint) => {
    deleteDeckMutation.mutate(id);
    if (activeDeckId === id) {
      setView("decks");
      setActiveDeckId(null);
    }
    toast.success("Deck deleted");
  };

  const handleAddCard = () => {
    if (!front.trim() || !back.trim() || activeDeckId == null) return;
    addCardMutation.mutate({
      deckId: activeDeckId,
      front: front.trim(),
      back: back.trim(),
    });
    setFront("");
    setBack("");
    toast.success("Card added");
  };

  const toggleMastered = (cardId: bigint) => {
    setMasteredSet((prev) => {
      const next = new Set(prev);
      if (next.has(cardId)) next.delete(cardId);
      else next.add(cardId);
      return next;
    });
  };

  const startStudy = () => {
    setStudyCards(shuffleArray([...cards]));
    setCardIndex(0);
    setFlipped(false);
    setView("study");
  };

  const handleShuffle = () => {
    setStudyCards((prev) => shuffleArray(prev));
    setCardIndex(0);
    setFlipped(false);
  };

  // DECKS VIEW
  if (view === "decks") {
    return (
      <div
        className="p-6 max-w-3xl mx-auto space-y-6"
        data-ocid="flashcards.page"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
              <LayersIcon className="h-5 w-5" />
            </div>
            <h1 className="font-display text-2xl font-bold gradient-text">
              Flashcards
            </h1>
          </div>
        </div>

        <div className="glass-card rounded-xl p-4">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Create New Deck
          </h3>
          <div className="flex gap-2">
            <Input
              placeholder="Deck name (e.g. Biology Chapter 5)"
              value={deckName}
              onChange={(e) => setDeckName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleAddDeck()}
              data-ocid="flashcards.deck_name_input"
            />
            <Button
              onClick={handleAddDeck}
              disabled={!deckName.trim()}
              data-ocid="flashcards.add_deck_button"
            >
              <Plus className="h-4 w-4 mr-1" />
              Create
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))}
          </div>
        ) : decks.length === 0 ? (
          <div
            className="text-center py-16 text-muted-foreground"
            data-ocid="flashcards.empty_state"
          >
            <LayersIcon className="h-12 w-12 mx-auto mb-3 opacity-20" />
            <p className="font-medium">No decks yet</p>
            <p className="text-xs mt-1">Create your first deck above</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {decks.map((d, i) => {
              const mastered = d.cards.filter((c: StudyCard) =>
                masteredSet.has(c.id),
              ).length;
              const progress =
                d.cards.length > 0 ? (mastered / d.cards.length) * 100 : 0;
              return (
                <button
                  key={String(d.id)}
                  type="button"
                  onClick={() => {
                    setActiveDeckId(d.id);
                    setCardIndex(0);
                    setFlipped(false);
                    setView("deck-detail");
                  }}
                  className="glass-card card-hover rounded-2xl p-5 text-left"
                  data-ocid={`flashcards.deck.${i + 1}`}
                >
                  <LayersIcon className="h-6 w-6 text-primary mb-3" />
                  <p className="font-semibold text-sm">{d.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {d.cards.length} card{d.cards.length !== 1 ? "s" : ""}
                    {d.cards.length > 0 && (
                      <span className="ml-2 text-emerald-400">
                        {mastered} mastered
                      </span>
                    )}
                  </p>
                  {d.cards.length > 0 && (
                    <div className="mt-3 h-1 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // DECK DETAIL VIEW
  if (view === "deck-detail" && activeDeck) {
    return (
      <div
        className="p-6 max-w-3xl mx-auto space-y-6"
        data-ocid="flashcards.detail.page"
      >
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setView("decks")}
            data-ocid="flashcards.back_button"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex-1 min-w-0">
            <h1 className="font-display text-xl font-bold gradient-text truncate">
              {activeDeck.name}
            </h1>
            <p className="text-xs text-muted-foreground">
              {cards.length} card{cards.length !== 1 ? "s" : ""}
              {cards.length > 0 && (
                <span className="ml-2">
                  ·{" "}
                  <span className="text-emerald-400">
                    {masteredCount} mastered
                  </span>
                </span>
              )}
            </p>
          </div>
          <div className="flex gap-2">
            {cards.length > 0 && (
              <Button onClick={startStudy} data-ocid="flashcards.study_button">
                Study
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="hover:text-destructive"
              onClick={() => handleDeleteDeck(activeDeck.id)}
              aria-label="Delete deck"
              data-ocid="flashcards.delete_deck_button"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Progress bar */}
        {cards.length > 0 && (
          <div>
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>Progress</span>
              <span>
                {masteredCount}/{cards.length} mastered
              </span>
            </div>
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${(masteredCount / cards.length) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Card list */}
        {cards.length === 0 ? (
          <p
            className="text-muted-foreground text-sm text-center py-8"
            data-ocid="flashcards.empty_state"
          >
            No cards yet — add one below
          </p>
        ) : (
          <div className="space-y-2">
            {cards.map((c, i) => (
              <div
                key={String(c.id)}
                className="glass-card rounded-xl px-4 py-3 flex items-start gap-3 group"
                data-ocid={`flashcards.card.${i + 1}`}
              >
                <button
                  type="button"
                  onClick={() => toggleMastered(c.id)}
                  className="mt-0.5 shrink-0"
                  aria-label={
                    masteredSet.has(c.id)
                      ? "Mark as not mastered"
                      : "Mark as mastered"
                  }
                  data-ocid={`flashcards.mastered_toggle.${i + 1}`}
                >
                  {masteredSet.has(c.id) ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Circle className="h-4 w-4 text-muted-foreground" />
                  )}
                </button>
                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      "text-sm font-medium",
                      masteredSet.has(c.id) &&
                        "text-muted-foreground line-through",
                    )}
                  >
                    {c.front}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {c.back}
                  </p>
                </div>
                {masteredSet.has(c.id) && (
                  <Badge
                    variant="outline"
                    className="text-xs border-emerald-500/40 text-emerald-400 shrink-0"
                  >
                    Mastered
                  </Badge>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Add card form */}
        <div className="glass-card rounded-xl p-4 space-y-3">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Add Card
          </h3>
          <Input
            placeholder="Front (question)"
            value={front}
            onChange={(e) => setFront(e.target.value)}
            data-ocid="flashcards.front_input"
          />
          <Input
            placeholder="Back (answer)"
            value={back}
            onChange={(e) => setBack(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleAddCard()}
            data-ocid="flashcards.back_input"
          />
          <Button
            onClick={handleAddCard}
            disabled={!front.trim() || !back.trim()}
            className="w-full"
            data-ocid="flashcards.add_card_button"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add Card
          </Button>
        </div>
      </div>
    );
  }

  // STUDY MODE VIEW
  const studyCard = studyCards[cardIndex];
  const isStudyCardMastered =
    studyCard != null && masteredSet.has(studyCard.id);
  return (
    <div
      className="p-6 max-w-2xl mx-auto space-y-6"
      data-ocid="flashcards.study.page"
    >
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => {
            setView("deck-detail");
            setCardIndex(0);
            setFlipped(false);
          }}
          data-ocid="flashcards.exit_study_button"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="font-display text-xl font-bold gradient-text">
          {activeDeck?.name}
        </h1>
        <span className="ml-auto text-sm text-muted-foreground">
          {cardIndex + 1} / {studyCards.length}
        </span>
      </div>

      <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full gradient-bg rounded-full transition-all duration-500"
          style={{
            width: `${studyCards.length > 0 ? ((cardIndex + 1) / studyCards.length) * 100 : 0}%`,
          }}
        />
      </div>

      {studyCard && (
        <button
          type="button"
          className="w-full text-left bg-transparent border-0 p-0"
          style={{ perspective: "1000px" }}
          onClick={() => setFlipped((f) => !f)}
          aria-label="Flip card"
          data-ocid="flashcards.study_card"
        >
          <div
            className="relative w-full transition-all duration-500"
            style={{
              transformStyle: "preserve-3d",
              transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
              height: "240px",
            }}
          >
            {/* Front */}
            <div
              className="glass-card absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-8 text-center"
              style={{ backfaceVisibility: "hidden" }}
            >
              <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">
                Question
              </p>
              <p className="text-xl font-semibold">{studyCard.front}</p>
              <p className="text-xs text-muted-foreground mt-6">
                Click to reveal answer
              </p>
            </div>
            {/* Back */}
            <div
              className="absolute inset-0 rounded-2xl flex flex-col items-center justify-center p-8 text-center"
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
                background:
                  "linear-gradient(135deg, var(--user-accent) 0%, var(--user-accent-secondary) 100%)",
              }}
            >
              <p className="text-xs uppercase tracking-widest mb-4 opacity-70">
                Answer
              </p>
              <p className="text-xl font-semibold">{studyCard.back}</p>
              {isStudyCardMastered && (
                <Badge className="mt-4 bg-emerald-500/20 text-emerald-300 border-emerald-500/40">
                  Mastered ✓
                </Badge>
              )}
            </div>
          </div>
        </button>
      )}

      {/* Controls */}
      <div className="flex items-center justify-center gap-3">
        <Button
          size="icon"
          variant="outline"
          onClick={() => {
            setCardIndex((i) => Math.max(0, i - 1));
            setFlipped(false);
          }}
          disabled={cardIndex === 0}
          data-ocid="flashcards.prev_button"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleShuffle}
          aria-label="Shuffle"
          data-ocid="flashcards.shuffle_button"
        >
          <Shuffle className="h-4 w-4" />
        </Button>
        {studyCard && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => toggleMastered(studyCard.id)}
            className={cn(
              isStudyCardMastered
                ? "border-emerald-500/40 text-emerald-400"
                : "border-border",
            )}
            data-ocid="flashcards.mastered_button"
          >
            <CheckCircle2 className="h-3.5 w-3.5 mr-1.5" />
            {isStudyCardMastered ? "Mastered" : "Mark Mastered"}
          </Button>
        )}
        {cardIndex === studyCards.length - 1 ? (
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              setStudyCards(shuffleArray([...cards]));
              setCardIndex(0);
              setFlipped(false);
            }}
            data-ocid="flashcards.restart_button"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
        ) : (
          <Button
            size="icon"
            variant="outline"
            onClick={() => {
              setCardIndex((i) => Math.min(studyCards.length - 1, i + 1));
              setFlipped(false);
            }}
            data-ocid="flashcards.next_button"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
