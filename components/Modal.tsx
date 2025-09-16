// components/Modal.tsx
"use client";

import { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex text-purple-950 items-center justify-center pointer-events-none">
      <div
        className="absolute inset-0 pointer-events-auto cursor-pointer"
        onClick={onClose}
      ></div>

      {/* Modal content */}
      <div className="relative z-50 pointer-events-auto bg-purple-50 rounded-xl shadow shadow-purple-300 w-full max-w-md p-6 m-4">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 font-bold text-xl cursor-pointer"
        >
          &times;
        </button>
        {title && <h2 className="text-xl font-semibold mb-4">{title}</h2>}
        <div>{children}</div>
      </div>
    </div>
  );
}
