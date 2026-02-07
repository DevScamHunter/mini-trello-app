import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
// import { useLogout } from "../../auth/useLogout";

import "./BoardsPage.scss";

import { boardsApi, type BoardDto } from "../../../api/boards.api";

type Board = Pick<BoardDto, "id" | "name">;

export default function BoardsPage() {
  const nav = useNavigate();
  // const logout = useLogout();

  const [boards, setBoards] = useState<Board[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadBoards() {
      setLoading(true);
      setError(null);

      try {
        const data = await boardsApi.getAll();
        const mapped: Board[] = data.map((b) => ({ id: b.id, name: b.name }));

        if (!cancelled) setBoards(mapped);
      } catch (e: unknown) {
        console.log(e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadBoards();

    return () => {
      cancelled = true;
    };
  }, []);

  function handleOpenBoard(boardId: string) {
    nav(`/boards/${boardId}`);
  }

  async function handleCreateBoard() {
    setError(null);

    try {
      const created = await boardsApi.create({
        name: "New board",
        description: "",
      });

      setBoards((prev) => [...prev, { id: created.id, name: created.name }]);
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <div className="boardsPage">
      <aside className="boardsPage__sidebar">
        <div className="boardsPage__logo">S</div>

        <div className="boardsPage__menu">
          <div className="boardsPage__menuItem boardsPage__menuItem--active">
            Boards
          </div>
          <div className="boardsPage__menuItem">All Members</div>
        </div>
        {/* <button
          className="boardSidebar__logout"
          type="button"
          style={{ display: "block" }}
          onClick={logout}
        >
          Logout
        </button> */}
      </aside>

      <main className="boardsPage__content">
        <div className="boardsPage__title">YOUR WORKSPACES</div>

        {error && <div className="boardsPage__error">{error}</div>}

        <div className="boardsPage__grid">
          {boards.map((b) => (
            <div
              key={b.id}
              className="boardsPage__boardCard"
              onClick={() => handleOpenBoard(b.id)}
            >
              {b.name}
            </div>
          ))}

          <div
            className="boardsPage__createCard"
            onClick={handleCreateBoard}
            aria-disabled={loading}
          >
            {loading ? "Loading..." : "+ Create a new board"}
          </div>
        </div>
      </main>
    </div>
  );
}
