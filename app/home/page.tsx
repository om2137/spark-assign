"use client";

import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import avatar from "@/public/avatar.jpg";
import Link from "next/link";
import Logo from "@/public/logo.png"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-200 to-white">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-2 text-gray-950">
          <ChevronLeft className="w-6 h-6" />
          <span>settings</span>
        </div>

        <div>
          <span className="font-semibold text-gray-950 text-lg">Home</span>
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

      {/* Main Content */}
      <div className="h-[90vh] bg-white rounded-4xl p-4">
        <div className="flex flex-col bg-purple-100 rounded-4xl justify-between h-[90%] ">
          {/* Example Card */}
          <div className=" shadow p-6 text-center">
            <h2 className="text-2xl font-semibold text-purple-700 mb-2">Welcome to Home</h2>
            <p className="text-gray-500">
              This is your home page. Navigate to dashboard or other sections from here.
            </p>
          </div>

          <div className=" h-full bg-purple-50 rounded-b-4xl flex items-center justify-center">
            <Link href="/" className="block bg-white rounded-xl shadow p-4 border border-gray-800 text-center text-gray-800 hover:bg-purple-50 transition">
              Go to Dashboard
            </Link>
          </div>

        </div>

        {/* Footer */}
        <div className="text-center text-xs text-gray-400 mt-6">
          <Image
            src={Logo}
            alt="Sparkonomy Logo"
            width={80}           
            height={24}
            className="object-contain"
          /> – sparking the creator economy
        </div>
      </div>
    </div>
  );
}
