import { useState } from "react";
import "./LoginModal.scss";

interface LoginModalProps {
  onSave: (name: string) => void;
  onClose?: () => void;
}

const LoginModal = ({ onSave, onClose }: LoginModalProps) => {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (name.trim()) {
      onSave(name.trim());
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-card">
        {onClose && (
          <button className="close-btn" onClick={onClose} type="button">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M18 6L6 18M6 6L18 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}

        <div className="decorative-icon icon-sword"></div>
        <div className="decorative-icon icon-puzzle"></div>
        <div className="decorative-icon icon-webgame"></div>
        <div className="decorative-icon icon-tictactoe"></div>

        <div className="modal-content">
          <p className="welcome-text">
            Привіт!
            <br />
            Ви потрапили на сайт інтерактивних ігор та завдань
            <br />
            Надіємось, що вам сподобається і ви отримаєте позитивні емоції!
            <br />
            Бажаємо Вам гарно провести час!
          </p>

          <form onSubmit={handleSubmit} className="modal-form">
            <label className="input-label">Введіть своє ім'я:</label>
            <input
              type="text"
              placeholder="Ваше ім'я..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="modal-input"
              autoFocus
            />
            <button type="submit" className="modal-btn" disabled={!name.trim()}>
              Зберегти
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
