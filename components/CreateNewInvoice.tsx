"use client";

import { useState } from "react";
import Modal from "./Modal";
import { statusIcons } from "@/app/page";
import { statusColors } from "@/json/Dashboard";
import StatusUpdate from "./StatusUpdate";

interface Invoice {
  label: string;
  amount: string;
  due: string;
  status: string;
}
interface CreateInvoiceCardProps {
  onCreate: (invoice: Invoice) => void;
}

export default function CreateInvoiceCard({ onCreate }: CreateInvoiceCardProps) {

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [invoice, setInvoice] = useState<Invoice>({
    label: "",
    amount: "",
    due: "",
    status: "Update Status",
  });

  const handleChange = (field: keyof Invoice, value: string) => {
    setInvoice((prev) => ({ ...prev, [field]: value }));
  };

  const handleCreate = () => {
    console.log("New Invoice:", invoice);
    if (onCreate) onCreate(invoice); 
    // Optional: call API or update parent state
    setIsModalOpen(false);
    setInvoice({ label: "", amount: "", due: "", status: "Update Status" });
  };

  return (
    <>
      {/* Card */}
      <div
        className="sm:w-1/2 mb-4 cursor-pointer"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="bg-purple-100 rounded-4xl shadow px-6 py-4 text-center mb-2">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 sm:w-10 sm:h-10 rounded-full border-4 border-purple-600 flex items-center justify-center text-gradient sm:text-4xl text-5xl">
              +
            </div>
          </div>
          <h2 className="text-2xl sm:text-xl font-semibold text-gradient mt-2">
            Create New Invoice
          </h2>
          <p className="text-sm text-gray-500">
            Start by creating and sending new invoice
          </p>
        </div>
        <div className="flex justify-center p-2">
          <p className="text-xs text-purple-400 mt-1">
            Or Upload an existing invoice and set payment reminder
          </p>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create Invoice"
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleCreate();
          }}
          className="flex flex-col gap-4"
        >
          {/* Client Name */}
          <div>
            <label className="block text-sm font-medium mb-1">Client Name</label>
            <input
              type="text"
              value={invoice.label}
              onChange={(e) => handleChange("label", e.target.value)}
              className="w-full border border-purple-300 rounded-md p-2"
              placeholder="Client Name"
              required
            />
          </div>

          <div className="flex items-center">
            {/* Amount */}
            <div>
              <label className="block text-sm font-medium mb-1">Amount</label>
              <input
                type="text"
                value={invoice.amount}
                onChange={(e) => {
                  // Remove non-digit characters
                  const numericValue = e.target.value.replace(/\D/g, "");
                  // Format as ₹1,25,000
                  const formattedValue = numericValue
                    ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
                      parseInt(numericValue)
                    )
                    : "";
                  handleChange("amount", formattedValue);
                }}
                className="w-full border border-gray-300 rounded-md p-2"
                placeholder="₹1,25,000"
                required
              />
            </div>
            {/* Status */}
            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <StatusUpdate
                currentStatus={"Update Status"}
                statusOptions={[
                  "Update Status",
                  "Unpaid",
                  "Disputed",
                  "Paid",
                  "Partially Paid",
                  "Overdue",
                  "Awaited",
                  "Draft",
                ]}
                statusColors={statusColors}
                statusIcons={statusIcons}
                onChange={(newStatus) => {
                  console.log("Invoice status updated to:", newStatus);
                  handleChange("status", newStatus)
                  // Optional: update the invoice state in parent here
                }} />
            </div>
          </div>

          {/* Due Date */}
          <div>
            <label className="block text-sm font-medium mb-1">Due Date</label>
            <input
              type="date"
              value={invoice.due}
              onChange={(e) => handleChange("due", e.target.value)}
              className="w-full border border-purple-300 rounded-md p-2"
              required
            />
          </div>



          {/* Create Button */}
          <button
            type="submit"
            className="bg-purple-600 text-white rounded-md py-2 px-4 hover:bg-purple-700 transition cursor-pointer"
          >
            Create
          </button>
        </form>
      </Modal>
    </>
  );
}
