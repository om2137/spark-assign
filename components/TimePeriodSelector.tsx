"use client";
import { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

interface TimePeriodSelectorProps {
    onChange?: (value: string) => void;
}

export default function TimePeriodSelector({ onChange }: TimePeriodSelectorProps) {
    const [period, setPeriod] = useState<string>("1Month");
    const [customFrom, setCustomFrom] = useState<Date | undefined>(undefined);
    const [customTo, setCustomTo] = useState<Date | undefined>(undefined);


    const formatDate = (date: Date) => {
        const dd = String(date.getDate()).padStart(2, "0");
        const mm = String(date.getMonth() + 1).padStart(2, "0");
        const yyyy = date.getFullYear();
        return `${dd}:${mm}:${yyyy}`;
    };

    const calculateRange = () => {
        const today = new Date();
        const fromDate = new Date(today);

        switch (period) {
            case "1Month":
                fromDate.setMonth(today.getMonth() - 1);
                return `${formatDate(fromDate)} - ${formatDate(today)}`;
            case "3Months":
                fromDate.setMonth(today.getMonth() - 3);
                return `${formatDate(fromDate)} - ${formatDate(today)}`;
            case "1Year":
                fromDate.setFullYear(today.getFullYear() - 1);
                return `${formatDate(fromDate)} - ${formatDate(today)}`;
            case "Custom":
                if (customFrom && customTo) {
                    return `${formatDate(customFrom)} - ${formatDate(customTo)}`;
                }
                return "dd:mm:yyyy - dd:mm:yyyy";
            default:
                return "dd:mm:yyyy - dd:mm:yyyy";
        }
    };

    const handleSelect = (value: string) => {
        setPeriod(value);
        if (onChange) onChange(value);
    };

    return (
        <div className="sm:w-[50%] bg-white rounded-xl border border-gray-300 sm:ml-4 p-4 mb-6">
            {/* Header */}
            <div className="flex text-gray-600 justify-between py-1">
                <h3 className="">Time Period</h3>
                <span className="text-sm">{calculateRange()}</span>
            </div>

            {/* Options */}
            <div className="flex flex-wrap gap-3 mt-2">
                {["1Month", "3Months", "1Year"].map((item) => (
                    <button
                        key={item}
                        onClick={() => handleSelect(item)}
                        className={`px-4 py-1 rounded-full border ${period === item
                            ? "bg-purple-50 border-purple-200 text-purple-600"
                            : "border-gray-300 text-gray-600"
                            }`}
                    >
                        {item}
                    </button>
                ))}

                {/* Custom Option */}
                <button
                    onClick={() => handleSelect("Custom")}
                    className={`px-4 py-1 rounded-full border ${period === "Custom"
                        ? "bg-purple-50 border-purple-200 text-purple-600"
                        : "border-gray-300 text-gray-600"
                        }`}
                >
                    Custom
                </button>
            </div>

            {/* If Custom selected */}
            {period === "Custom" && (
                <div className="mt-3 flex gap-3">
                    <DatePicker
                        selected={customFrom}
                        onChange={(date) => setCustomFrom(date ?? undefined)} 
                        selectsStart
                        startDate={customFrom}
                        endDate={customTo}
                        placeholderText="From Date"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-600"
                    />

                    <DatePicker
                        selected={customTo}
                        onChange={(date) => setCustomTo(date ?? undefined)} 
                        selectsEnd
                        startDate={customFrom}
                        endDate={customTo}
                        minDate={customFrom}
                        placeholderText="To Date"
                        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-600"
                    />

                </div>
            )}
        </div>
    );
}
