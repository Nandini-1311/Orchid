"use client";

import { useEffect, useMemo, useState } from "react";

type Status = "Pending" | "In Progress" | "Completed";

type Card = {
  id: number;
  title: string;
  description: string;
  status: Status;
};

type FormState = {
  title: string;
  description: string;
};

type PendingDeletion = {
  card: Card;
  index: number;
  expiresAt: number;
};

const columns: Status[] = ["Pending", "In Progress", "Completed"];

const initialCards: Card[] = [
  {
    id: 1,
    title: "Map orchid launch flow",
    description:
      "Outline the homepage, board actions, and polished touchpoints for the assignment demo.",
    status: "Pending",
  },
  {
    id: 2,
    title: "Design glass task cards",
    description:
      "Keep the interface airy, legible, and premium with minimal motion.",
    status: "In Progress",
  },
  {
    id: 3,
    title: "Ship delightful interactions",
    description:
      "Add subtle transitions, empty states, and clear task controls across the board.",
    status: "Completed",
  },
];

const emptyForm: FormState = { title: "", description: "" };

export default function OrchidBoard() {
  const [cards, setCards] = useState<Card[]>([]);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [pendingDeletion, setPendingDeletion] = useState<PendingDeletion | null>(
    null,
  );
  const [countdownTick, setCountdownTick] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setCards(initialCards);
      setIsLoading(false);
    }, 500);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!pendingDeletion) {
      return;
    }

    const interval = window.setInterval(() => {
      setCountdownTick(Date.now());
    }, 250);
    const timeout = window.setTimeout(() => {
      setPendingDeletion(null);
    }, Math.max(0, pendingDeletion.expiresAt - Date.now()));

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [pendingDeletion]);

  const undoSecondsLeft = pendingDeletion
    ? Math.max(0, Math.ceil((pendingDeletion.expiresAt - countdownTick) / 1000))
    : 15;

  const filteredCards = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return cards;
    }

    return cards.filter((card) => {
      const content = `${card.title} ${card.description}`.toLowerCase();
      return content.includes(normalizedQuery);
    });
  }, [cards, query]);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const title = form.title.trim();
    const description = form.description.trim();

    if (!title || !description) {
      return;
    }

    if (editingId !== null) {
      setCards((current) =>
        current.map((card) =>
          card.id === editingId ? { ...card, title, description } : card,
        ),
      );
      resetForm();
      return;
    }

    setCards((current) => [
      {
        id: Date.now(),
        title,
        description,
        status: "Pending",
      },
      ...current,
    ]);
    resetForm();
  }

  function handleEdit(card: Card) {
    setEditingId(card.id);
    setForm({ title: card.title, description: card.description });
  }

  function handleDelete(cardId: number) {
    const shouldDelete = window.confirm(
      "Delete this task card? You can undo it for 15 seconds.",
    );

    if (!shouldDelete) {
      return;
    }

    let nextPendingDeletion: PendingDeletion | null = null;

    setCards((current) => {
      const index = current.findIndex((card) => card.id === cardId);

      if (index === -1) {
        return current;
      }

      nextPendingDeletion = {
        card: current[index],
        index,
        expiresAt: Date.now() + 15000,
      };

      return current.filter((card) => card.id !== cardId);
    });

    if (nextPendingDeletion) {
      setCountdownTick(Date.now());
      setPendingDeletion(nextPendingDeletion);
    }

    if (editingId === cardId) {
      resetForm();
    }
  }

  function handleUndoDelete() {
    if (!pendingDeletion) {
      return;
    }

    setCards((current) => {
      const nextCards = [...current];
      const insertAt = Math.min(pendingDeletion.index, nextCards.length);
      nextCards.splice(insertAt, 0, pendingDeletion.card);
      return nextCards;
    });
    setPendingDeletion(null);
  }

  function moveCard(cardId: number, direction: "back" | "forward") {
    setCards((current) =>
      current.map((card) => {
        if (card.id !== cardId) {
          return card;
        }

        const currentIndex = columns.indexOf(card.status);
        const nextIndex =
          direction === "forward" ? currentIndex + 1 : currentIndex - 1;
        const nextStatus = columns[nextIndex];

        if (!nextStatus) {
          return card;
        }

        return { ...card, status: nextStatus };
      }),
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
      <div className="aurora-mesh" />
      <div className="orchid-ambient orchid-ambient-one" />
      <div className="orchid-ambient orchid-ambient-two" />

      <section className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        {pendingDeletion ? (
          <div className="glass-panel animate-rise flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-white">
                &quot;{pendingDeletion.card.title}&quot; was deleted.
              </p>
              <p className="text-sm text-white/65">
                Undo is available for {undoSecondsLeft} more second
                {undoSecondsLeft === 1 ? "" : "s"}.
              </p>
            </div>
            <button
              type="button"
              onClick={handleUndoDelete}
              className="action-glow rounded-full border border-[#8de5c3]/30 bg-[#c9fff0] px-5 py-3 text-sm font-semibold text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:bg-[#a8f5e0]"
            >
              Undo delete
            </button>
          </div>
        ) : null}

        <header className="glass-panel animate-rise grid gap-6 p-6 lg:grid-cols-[1.35fr_0.65fr] lg:p-8">
          <div className="space-y-4">
            <span className="hero-badge inline-flex w-fit items-center rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/75">
              Workflow Board
            </span>
            <div className="space-y-3">
              <h1 className="hero-title font-display max-w-2xl text-4xl leading-tight sm:text-5xl lg:text-6xl">
                Kanban board
              </h1>
              <p className="max-w-2xl text-sm leading-7 text-white/68 sm:text-base">
                Create, edit, move, filter, and remove cards across the full
                workflow while keeping the experience clean, responsive, and
                assignment-ready.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {[
              { label: "Tasks", value: cards.length },
              {
                label: "In Motion",
                value: cards.filter((card) => card.status === "In Progress").length,
              },
              { label: "Done", value: cards.filter((card) => card.status === "Completed").length },
            ].map((item) => (
              <div
                key={item.label}
                className="stats-card rounded-3xl border border-white/15 bg-white/8 p-4 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-white/55">
                  {item.label}
                </p>
                <p className="mt-3 text-3xl font-semibold text-white">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </header>

        <section className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <aside className="glass-panel animate-rise-delayed p-5 sm:p-6">
            <div className="mb-5 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/55">
                {editingId !== null ? "Edit Card" : "Create Card"}
              </p>
              <h2 className="font-display text-3xl text-white">
                {editingId !== null ? "Refine the task" : "Plant a new task"}
              </h2>
              <p className="text-sm leading-6 text-white/65">
                New cards land in <span className="text-white">Pending</span>.
                You can update details anytime before moving them along.
              </p>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="block space-y-2">
                <span className="text-sm text-white/78">Title</span>
                <input
                  value={form.title}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      title: event.target.value,
                    }))
                  }
                  placeholder="Ex. Finalize launch copy"
                  className="w-full rounded-2xl border border-white/15 bg-black/15 px-4 py-3 text-sm text-white outline-none transition duration-300 placeholder:text-white/35 focus:border-white/35 focus:bg-black/20"
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm text-white/78">Description</span>
                <textarea
                  value={form.description}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      description: event.target.value,
                    }))
                  }
                  placeholder="Capture the intent, next step, or note for the task."
                  rows={5}
                  className="w-full rounded-2xl border border-white/15 bg-black/15 px-4 py-3 text-sm text-white outline-none transition duration-300 placeholder:text-white/35 focus:border-white/35 focus:bg-black/20"
                />
              </label>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  className="action-glow rounded-full border border-[#8de5c3]/30 bg-[#c9fff0] px-5 py-3 text-sm font-semibold text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:bg-[#a8f5e0]"
                >
                  {editingId !== null ? "Save changes" : "Create card"}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="action-glow rounded-full border border-white/15 bg-white/8 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/12"
                >
                  Clear
                </button>
              </div>
            </form>

            <div className="mt-6 rounded-3xl border border-white/10 bg-black/12 p-4">
              <label className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-white/55">
                  Search Tasks
                </span>
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Filter by title or description"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/6 px-4 py-3 text-sm text-white outline-none transition duration-300 placeholder:text-white/30 focus:border-white/30"
                />
              </label>
            </div>
          </aside>

          <section className="grid gap-5 lg:grid-cols-3">
            {columns.map((column, columnIndex) => {
              const columnCards = filteredCards.filter(
                (card) => card.status === column,
              );

              return (
                <div
                  key={column}
                  className="glass-panel column-shell animate-rise flex min-h-[420px] flex-col p-5"
                  style={{ animationDelay: `${columnIndex * 120 + 120}ms` }}
                >
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-white/50">
                        Stage {columnIndex + 1}
                      </p>
                      <h3 className="mt-2 font-display text-2xl text-white">
                        {column}
                      </h3>
                    </div>
                    <span className="status-pill rounded-full border border-white/10 bg-white/8 px-3 py-1 text-sm text-white/70">
                      {columnCards.length}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-4">
                    {isLoading ? (
                      Array.from({ length: 2 }).map((_, index) => (
                        <div
                          key={`${column}-loading-${index}`}
                          className="loading-sheen rounded-3xl border border-white/10 bg-white/8 p-4"
                        >
                          <div className="mb-3 h-4 w-2/3 rounded-full bg-white/10" />
                          <div className="h-3 w-full rounded-full bg-white/10" />
                          <div className="mt-2 h-3 w-4/5 rounded-full bg-white/10" />
                        </div>
                      ))
                    ) : columnCards.length === 0 ? (
                      <div className="flex flex-1 items-center justify-center rounded-3xl border border-dashed border-white/15 bg-black/10 p-5 text-center text-sm leading-6 text-white/50">
                        No cards here yet. Move one in or create a fresh task to
                        keep the workflow moving.
                      </div>
                    ) : (
                      columnCards.map((card) => (
                        <article
                          key={card.id}
                          className="card-pop rounded-[28px] border border-white/12 bg-white/9 p-4 text-white shadow-[0_24px_60px_rgba(7,10,20,0.25)] transition duration-300 hover:bg-white/12"
                          style={{ animationDelay: `${columnIndex * 100 + (card.id % 5) * 70}ms` }}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h4 className="text-lg font-semibold leading-7">
                                {card.title}
                              </h4>
                              <p className="mt-2 text-sm leading-6 text-white/68">
                                {card.description}
                              </p>
                            </div>
                            <span className="status-pill rounded-full border border-white/10 bg-black/15 px-2.5 py-1 text-[11px] uppercase tracking-[0.18em] text-white/60">
                              {card.status}
                            </span>
                          </div>

                          <div className="mt-5 flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => moveCard(card.id, "back")}
                              disabled={card.status === "Pending"}
                              className="action-glow rounded-full border border-white/12 bg-white/8 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/12 disabled:cursor-not-allowed disabled:opacity-35"
                            >
                              Back
                            </button>
                            <button
                              type="button"
                              onClick={() => moveCard(card.id, "forward")}
                              disabled={card.status === "Completed"}
                              className="action-glow rounded-full border border-[#7fd6ff]/30 bg-[#d9f4ff] px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-900 transition duration-300 hover:-translate-y-0.5 hover:bg-[#bfeaff] disabled:cursor-not-allowed disabled:opacity-35"
                            >
                              Move
                            </button>
                            <button
                              type="button"
                              onClick={() => handleEdit(card)}
                              className="action-glow rounded-full border border-white/12 bg-transparent px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white/84 transition duration-300 hover:-translate-y-0.5 hover:bg-white/10"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(card.id)}
                              className="action-glow rounded-full border border-[#b18cff]/30 bg-[#b18cff]/10 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#efe5ff] transition duration-300 hover:-translate-y-0.5 hover:bg-[#b18cff]/18"
                            >
                              Delete
                            </button>
                          </div>
                        </article>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </section>
        </section>
      </section>
    </main>
  );
}
