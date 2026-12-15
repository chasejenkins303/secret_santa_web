import { useState } from "react";
import GiftBox from "../components/GiftBox";
import Modal from "../components/Modal";

const NAMES = [
  "Chase",
  "Zack",
  "Meg",
  "Patti",
  "Scott",
  "Danny",
  "Becky",
  "Maria",
  "Tommy",
  "Sherri",
  "JG",
  "Claire",
  "Ryan",
  "Trenda",
];

function Main() {
  const [useModal, setUseModal] = useState(false);
  const [name, setName] = useState("");

  return (
    <main className="relative min-h-screen bg-green px-4 py-10 sm:py-14">
      {useModal && <Modal setUseModal={setUseModal} text={name} />}

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
        <header className="mb-8 text-center sm:mb-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">
            Secret Santa
          </p>
          <h1 className="mt-2 rounded-2xl bg-red px-6 py-4 text-2xl font-bold text-white shadow-xl sm:px-10 sm:text-3xl">
            Select your name
          </h1>
        </header>

        <div className="grid w-full grid-cols-2 justify-items-center gap-4 sm:grid-cols-3 sm:gap-8 lg:grid-cols-4">
          {NAMES.map((n) => (
            <GiftBox
              key={n}
              name={n}
              setUseModal={setUseModal}
              setName={setName}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default Main;