import { useEffect, useState } from "react";

type ModalProps = {
  text: string;
  setUseModal: (open: boolean) => void;
};

function Modal({ text, setUseModal }: ModalProps) {
  const [assignedTo, setAssignedTo] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    async function loadAssignment() {
      try {
        const fileURL = `${process.env.PUBLIC_URL}/files/${text}.txt`;
        const response = await fetch(fileURL);
        const data = await response.text();
        setAssignedTo(data.trim());
      } catch (err) {
        console.error("Error loading assignment:", err);
        setAssignedTo("ERROR");
      }
    }

    loadAssignment();
  }, [text]);

  const close = () => setUseModal(false);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
    >
      <div className="relative my-auto w-full max-w-md rounded-2xl border-4 border-gold bg-green p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          aria-label="Close"
          onClick={close}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-xl text-white/80 transition hover:bg-white/10 hover:text-gold"
        >
          ✕
        </button>

        <h2
          id="modal-title"
          className="px-8 text-center text-2xl font-bold text-gold drop-shadow-md sm:text-3xl"
        >
          Confirm it's you, {text}!
        </h2>

        <p className="mt-4 text-center text-sm text-white/90 sm:text-base">
          When you click confirm, your Secret Santa assignment will be revealed.
          If you are <b>not</b> {text}, please click Cancel so you don't ruin
          the surprise!
        </p>

        <div className="mt-6 rounded-xl border-2 border-gold bg-white/10 p-5 text-center shadow-inner">
          {assignedTo === null ? (
            <p className="text-lg text-white">Loading...</p>
          ) : (
            <>
              <p className="pb-2 text-sm text-white sm:text-base">
                <b>{text}</b>, you will be getting a gift for:
              </p>
              <p className="break-words text-4xl font-bold text-gold drop-shadow-lg sm:text-5xl">
                {revealed ? assignedTo : "???"}
              </p>
            </>
          )}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
          <button
            type="button"
            onClick={close}
            className="rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-base font-semibold text-white transition hover:bg-white/20"
          >
            {revealed ? "Close" : "Cancel"}
          </button>

          <button
            type="button"
            onClick={() => setRevealed(true)}
            disabled={assignedTo === null || revealed}
            className="rounded-xl bg-red px-4 py-3 text-base font-semibold text-white shadow-lg transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:brightness-100"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;