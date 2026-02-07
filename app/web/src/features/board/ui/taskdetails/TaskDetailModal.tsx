import { useEffect, useState } from "react";
import Modal from "../../../../shared/ui/Modal";
import "./TaskDetailModal.scss";

type Props = {
  open: boolean;
  cardTitle: string;
  cardDesc: string;
  onClose: () => void;
  onRename: (newTitle: string) => void;
  onUpdateDesc: (newDesc: string) => void;
};

export default function TaskDetailModal({
  open,
  cardTitle,
  cardDesc,
  onClose,
  onRename,
  onUpdateDesc,
}: Props) {
  const [title, setTitle] = useState(cardTitle);
  const [desc, setDesc] = useState(cardDesc);

  useEffect(() => {
    setTitle(cardTitle);
  }, [cardTitle]);
  useEffect(() => {
    setDesc(cardDesc);
  }, [cardDesc]);
  function handleSaveTitle() {
    const value = title.trim();
    if (!value) return;
    onRename(value);
  }
  function handleSaveDesc() {
    const value = desc.trim();
    onUpdateDesc(value);
  }
  return (
    <Modal open={open} title="" onClose={onClose} width={860}>
      <div className="taskModal">
        <div className="taskModal__main">
          <input
            className="taskModal__title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={handleSaveTitle}
          />

          <div className="taskModal__section">
            <div className="taskModal__sectionTitle">Members</div>
            <div className="taskModal__members">
              <div className="taskModal__avatar">SD</div>
              <div className="taskModal__avatar">SD</div>
              <div className="taskModal__avatar taskModal__avatar--add">+</div>
            </div>
          </div>

          <div className="taskModal__section">
            <div className="taskModal__sectionTitle">Description</div>
            <textarea
              className="taskModal__desc"
              placeholder="Add a more detailed description..."
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              onBlur={handleSaveDesc}
            />
          </div>

          <div className="taskModal__section">
            <div className="taskModal__sectionTitle">Activity</div>
            <input
              className="taskModal__comment"
              placeholder="Write a comment..."
            />
          </div>
        </div>

        <div className="taskModal__side">
          <div className="taskModal__sideTitle">Add to card</div>
          <button className="taskModal__sideBtn" type="button">
            Members
          </button>
          <button className="taskModal__sideBtn" type="button">
            GitHub
          </button>
          <button className="taskModal__sideBtn" type="button">
            Attachments
          </button>

          <div className="taskModal__sideTitle taskModal__sideTitle--mt">
            Actions
          </div>
          <button className="taskModal__sideBtn" type="button">
            Archive
          </button>
        </div>
      </div>
    </Modal>
  );
}
