import { createBrowserRouter } from "react-router-dom";

import LoginPage from "../features/auth/pages/login/LoginPage";
import VerifyPage from "../features/auth/pages/verify/VerifyPage";
import BoardsPage from "../features/boards/pages/BoardsPage";
import BoardPage from "../features/board/pages/BoardPage";
import UsersPage from "../features/users/pages/UsersPage";

export const router = createBrowserRouter([
  { path: "/", element: <LoginPage /> },

  { path: "/auth/login", element: <LoginPage /> },
  { path: "/auth/verify", element: <VerifyPage /> },

  { path: "/boards", element: <BoardsPage /> },
  { path: "/boards/:boardId", element: <BoardPage /> },

  { path: "/users", element: <UsersPage /> },
]);
