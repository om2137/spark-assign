"use client";

import { JSX } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretDown } from "@fortawesome/free-solid-svg-icons";
import { StatusButton } from "@/components/Buttons";
import StatusUpdate from "./StatusUpdate";

interface Invoice {
    label: string;
    amount: string;
    due: string;
    status: string;
}

interface Props {
    invoices: Invoice[];
    statusColors: Record<string, string>;
    statusIcons: Record<string, JSX.Element | null>;
}

export default function InvoicesList({ invoices, statusColors, statusIcons }: Props) {
    return (
        <div className="h-full rounded-xl  text-gray-600">
            <div className="flex justify-between p-2">
                <h3 className="font-semibold mb-2">Your Invoices</h3>
                <FontAwesomeIcon icon={faCaretDown} className="w-4 h-4 text-black" />
            </div>

            <div className="h-[88%] flex flex-col gap-2 overflow-auto">
                {invoices.map((inv, idx) => (
                    <div
                        key={idx}
                        className="flex justify-between items-center border border-gray-300 rounded-2xl p-3"
                    >
                        <div>
                            <p className="font-medium">{inv.label}</p>
                            <p className="text-sm text-gray-500 py-1">
                                {inv.amount}, Due: {inv.due}
                            </p>
                        </div>
                        <div className="flex items-center gap-2">
                            {inv.status === "Update Status" ? (

                                <StatusUpdate
                                    currentStatus={inv.status} // initial status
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
                                        // Optional: update the invoice state in parent here
                                    }}
                                />


                            ) : (
                                <>
                                    <StatusButton color={statusColors[inv.status]} title={inv.status} />
                                    {statusIcons[inv.status] || null}
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
