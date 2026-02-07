import { useState } from "react";
import Modal from "../../../../shared/ui/Modal";
import "./InviteMemberModal.scss";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function InviteMemberModal({ open, onClose }: Props) {
  const [value, setValue] = useState("");

  function handleInvite() {
    setValue("");
    onClose();
  }

  return (
    <Modal open={open} title="Invite to board" onClose={onClose} width={520}>
      <div className="inviteModal">
        <input
          className="inviteModal__input"
          placeholder="Email address or name"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />

        <button
          className="inviteModal__btn"
          type="button"
          onClick={handleInvite}
          disabled={!value.trim()}
        >
          Invite
        </button>
      </div>
    </Modal>
  );
}
