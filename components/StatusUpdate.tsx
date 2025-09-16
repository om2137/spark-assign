"use client";

import { useState } from "react";
import { ReactNode } from "react";

interface StatusUpdateProps {
  currentStatus: string;
  statusOptions: string[];
  statusColors: Record<string, string>;
  statusIcons?: Record<string, ReactNode>;
  onChange?: (newStatus: string) => void;
}

export default function StatusUpdate({
  currentStatus,
  statusOptions,
  statusColors,
  statusIcons,
  onChange,
}: StatusUpdateProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(currentStatus);

  const handleSelect = (status: string) => {
    setSelectedStatus(status);
    setIsOpen(false);
    if (onChange) onChange(status);
  };

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex flex-nowrap text-nowrap items-center gap-1 px-3 py-2 ml-2 rounded-full text-sm font-medium ${statusColors[selectedStatus]}`}
      >
        {selectedStatus} {statusIcons?.[selectedStatus] || null}
      </button>

      {isOpen && (
        <ul className="absolute right-0 mt-1 w-max bg-white border border-gray-300 rounded-lg shadow-lg z-50">
          {statusOptions.map((status) => (
            <li
              key={status}
              onClick={() => handleSelect(status)}
              className={`cursor-pointer px-3 py-2 hover:bg-gray-100 flex items-center gap-1 ${statusColors[status]}`}
            >
              {statusIcons?.[status] || null} {status}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
