"use client";

import { JSX, useState } from "react";
import { Bell, ChevronLeft, Pencil } from "lucide-react";
import Image from "next/image";
import avatar from "@/public/avatar.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCaretDown } from "@fortawesome/free-solid-svg-icons";
import TimePeriodSelector from "@/components/TimePeriodSelector";
import EarningsSummary from "@/components/EarningChange";
import InvoicesList from "@/components/InvoiceList";
import { data, invoices as initialInvoices, statusColors } from "@/json/Dashboard";
import IncomeTrendChart from "@/components/IncomeTrend";
import CreateInvoiceCard from "@/components/CreateNewInvoice";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Logo from "@/public/logo.png"

export const statusIcons: Record<string, JSX.Element | null> = {
  Overdue: <Bell className="w-5 h-5 text-gray-500" />,
  Awaited: <Bell className="w-5 h-5 text-gray-500" />,
  Draft: <Pencil className="w-5 h-5 text-gray-500" />,
  "Update Status": <FontAwesomeIcon icon={faCaretDown} className="w-4 h-4 text-white" />,
};

export default function DashboardPage() {

  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);

  const handleBackClick = () => {
    setIsExiting(true);
    setTimeout(() => router.push("/home"), 500);
  };


  const [period, setPeriod] = useState("1Month");

  const [invoiceList, setInvoiceList] = useState(initialInvoices);
  const handleAddInvoice = (newInvoice: typeof initialInvoices[0]) => {
    setInvoiceList((prev) => [newInvoice, ...prev]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-200 to-white ">
      {/* Top Bar */}
      <div className="flex items-center justify-between  p-4">
        <button type="button" onClick={handleBackClick} className="flex text-black items-center justify-start cursor=pointer">
          {/* <Link href={"/home"} > */}
          <ChevronLeft className="w-6 h-6" />
          <span className=" text-gray-950 ">Back</span>
          {/* </Link> */}
        </button>

        <div>
          <span className="font-semibold text-gray-950 text-lg">Dashboard</span>
        </div>
        <Image
          src={avatar}
          alt="Profile"
          width={42}
          height={42}
          className="rounded-full object-cover"
          style={{ aspectRatio: "1 / 1" }}
        />
      </div>
      <motion.div
        initial={{ y: 0, opacity: 1 }}
        animate={isExiting ? { y: "100%", opacity: 0 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      // className="bg-white rounded-t-4xl p-4 overflow-y-auto"
      >
        <div className=" bg-white rounded-t-4xl p-4">
          {/* Create New Invoice */}
          <div className=" flex flex-col sm:flex-row">

            <CreateInvoiceCard onCreate={handleAddInvoice} />

            {/* Time Period */}
            <TimePeriodSelector onChange={setPeriod} />
          </div>
          {/* Earnings Summary */}
          <EarningsSummary period={period} />

          <div className="flex flex-col sm:flex-row w-full sm:h-[500px] gap-2">
            {/* Income Trend */}
            <div className="sm:w-1/2 p-2">
              <IncomeTrendChart data={data} />
            </div>

            {/* Invoices */}
            <div className="sm:w-1/2 p-2">
              <div className="h-full bg-white rounded-xl ">
                <InvoicesList
                  invoices={invoiceList}
                  statusColors={statusColors}
                  statusIcons={statusIcons}
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col text-center text-xs text-gray-400 mt-6 items-center justify-center gap-2">
            <Image
              src={Logo}
              alt="Sparkonomy Logo"
              width={80}            // adjust size as needed
              height={24}
              className="object-contain"
            />
            <span>sparking the creator economy</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
