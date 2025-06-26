"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function ResetPassword() {
  const [newPassword, setPassword] = useState("");
  const router = useRouter();
  const params = useParams();
  const token = params?.token as string;



  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!newPassword || newPassword.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }

    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_SERVER_URI}reset-set-password`,

        {
          token,
          newPassword,
        }
      );

      toast.success(res.data.message || "Password reset successfully!", {
        duration: 3000,
      });

      setTimeout(() => {
        router.push("/services/auth/login");
      }, 3000);
    } catch (err: any) {
      toast.error(err?.response?.data?.message || "Reset failed");
      console.log(`error reset password `, err?.response?.data?.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Reset Your Password
        </h2>
        <form onSubmit={handleReset} className="space-y-5">
          <input
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-300"
          >
            Reset Password
          </button>
        </form>
        <p className="text-xs text-gray-500 text-center mt-4">
          After resetting, you’ll be redirected to the login page.
        </p>
      </div>
    </div>
  );
}
