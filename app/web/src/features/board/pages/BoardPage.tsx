import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import "./BoardPage.scss";

import BoardSidebar from "../ui/sidebar/BoardSidebar";
import ColumnLane from "../ui/column/ColumnLane";
import TaskDetailModal from "../ui/taskdetails/TaskDetailModal";
import InviteMemberModal from "../ui/invite/InviteMemberModal";

import { boardsApi } from "../../../api/boards.api";
import { cardsApi, type CardDto } from "../../../api/cards.api";

type CardStatus = "todo" | "doing" | "done";

type Card = {
  id: string;
  title: string;
  description: string;
  status: CardStatus;
  position: number;
};

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "Unexpected error";
}

function mapCard(dto: CardDto): Card {
  return {
    id: dto.id,
    title: dto.name,
    description: dto.description,
    status: dto.status ?? "todo",
    position: dto.position ?? 0,
  };
}

export default function BoardPage() {
  const { boardId } = useParams();

  const [boardName, setBoardName] = useState("Board");
  const [cards, setCards] = useState<Card[]>([]);
  const [selectedCardId, setSelectedCardId] = useState("");
  const [openInvite, setOpenInvite] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!boardId) return;

    let cancelled = false;
    const currentBoardId = boardId;

    async function loadBoardData() {
      setLoading(true);
      setError(null);

      try {
        const [boards, cardDtos] = await Promise.all([
          boardsApi.getAll(),
          cardsApi.getByBoard(currentBoardId),
        ]);

        if (cancelled) return;

        const board = boards.find((b) => b.id === currentBoardId);
        setBoardName(board?.name ?? "Board");
        setCards(cardDtos.map(mapCard));
      } catch (err: unknown) {
        if (!cancelled) setError(getErrorMessage(err));
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadBoardData();

    return () => {
      cancelled = true;
    };
  }, [boardId]);

  const lanes = useMemo(() => {
    const sorted = [...cards].sort((a, b) => a.position - b.position);
    return {
      todo: sorted.filter((c) => c.status === "todo"),
      doing: sorted.filter((c) => c.status === "doing"),
      done: sorted.filter((c) => c.status === "done"),
    };
  }, [cards]);

  const selectedCard = useMemo(() => {
    return cards.find((c) => c.id === selectedCardId) ?? null;
  }, [cards, selectedCardId]);

  async function handleAddCard(status: CardStatus) {
    if (!boardId) return;

    setError(null);

    const nextPos =
      Math.max(
        0,
        ...cards.filter((c) => c.status === status).map((c) => c.position),
      ) + 1;

    try {
      const created = await cardsApi.create({
        boardId,
        name: "New card",
        status,
        description: "",
      });

      setCards((prev) => [
        ...prev,
        {
          id: created.id,
          title: created.name,
          description: created.description,
          status,
          position: nextPos,
        },
      ]);
    } catch (err: unknown) {
      setError(getErrorMessage(err));
    }
  }

  function handleOpenCard(cardId: string) {
    setSelectedCardId(cardId);
  }

  function handleCloseTask() {
    setSelectedCardId("");
  }

  async function handleRenameCard(newTitle: string) {
    if (!boardId) return;
    if (!selectedCard) return;

    const currentBoardId = boardId;
    const cardId = selectedCard.id;
    const oldTitle = selectedCard.title;

    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, title: newTitle } : c)),
    );

    try {
      await cardsApi.update(currentBoardId, cardId, { name: newTitle });
    } catch (err: unknown) {
      setError(getErrorMessage(err));
      setCards((prev) =>
        prev.map((c) => (c.id === cardId ? { ...c, title: oldTitle } : c)),
      );
    }
  }
  async function handleUpdateCardDesc(newDesc: string) {
    if (!boardId) return;
    if (!selectedCard) return;

    const currentBoardId = boardId;
    const cardId = selectedCard.id;

    const oldDesc = selectedCard.description;

    setCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, description: newDesc } : c)),
    );

    try {
      await cardsApi.update(currentBoardId, cardId, {
        name: selectedCard.title,
        description: newDesc,
      });
    } catch (err: unknown) {
      setError(getErrorMessage(err));
      setCards((prev) =>
        prev.map((c) => (c.id === cardId ? { ...c, description: oldDesc } : c)),
      );
    }
  }

  return (
    <div className="boardPage">
      <header className="boardPage__header">
        <div className="boardPage__brand">
          {loading ? "Loading..." : boardName}
        </div>
        <button
          className="boardPage__inviteBtn"
          type="button"
          onClick={() => setOpenInvite(true)}
        >
          Invite
        </button>
      </header>

      <div className="boardPage__body">
        <aside className="boardPage__left">
          <BoardSidebar onInvite={() => setOpenInvite(true)} />
        </aside>

        <main className="boardPage__main">
          {error && <div className="boardPage__error">{error}</div>}

          <div className="boardPage__lanes">
            <ColumnLane
              title="Todo"
              items={lanes.todo}
              onAdd={() => handleAddCard("todo")}
              onOpen={(id) => handleOpenCard(id)}
            />
            <ColumnLane
              title="Doing"
              items={lanes.doing}
              onAdd={() => handleAddCard("doing")}
              onOpen={(id) => handleOpenCard(id)}
            />
            <ColumnLane
              title="Done"
              items={lanes.done}
              onAdd={() => handleAddCard("done")}
              onOpen={(id) => handleOpenCard(id)}
            />

            <div className="boardPage__addList">
              <div className="boardPage__addListInner">+ Add another list</div>
            </div>
          </div>
        </main>
      </div>

      <TaskDetailModal
        open={!!selectedCard}
        cardTitle={selectedCard?.title ?? ""}
        cardDesc={selectedCard?.description ?? ""}
        onClose={handleCloseTask}
        onRename={handleRenameCard}
        onUpdateDesc={handleUpdateCardDesc}
      />

      <InviteMemberModal
        open={openInvite}
        onClose={() => setOpenInvite(false)}
      />
    </div>
  );
}
