import "./BoardSidebar.scss";
// import { useLogout } from "../../../auth/useLogout";

type Props = {
  onInvite: () => void;
};

export default function BoardSidebar({ onInvite }: Props) {
  // const logout = useLogout();

  return (
    <div className="boardSidebar">
      <div className="boardSidebar__title">Members</div>

      <div className="boardSidebar__members">
        <div className="boardSidebar__avatar">SD</div>
        <div className="boardSidebar__avatar">SD</div>
        <div className="boardSidebar__avatar">SD</div>
        <div className="boardSidebar__avatar">SD</div>
      </div>

      <button className="boardSidebar__invite" type="button" onClick={onInvite}>
        + Invite
      </button>
      {/* <button
        className="boardSidebar__logout"
        type="button"
        style={{ display: "block" }}
        onClick={logout}
      >
        Logout
      </button> */}
    </div>
  );
}
