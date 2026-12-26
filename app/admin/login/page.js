"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import { FiMail, FiLock, FiEye, FiEyeOff, FiAlertCircle } from "react-icons/fi";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/users/admin-login`,
        { email, password }
      );
      if (res.data.token) {
        localStorage.setItem("adminToken", res.data.token);
        router.push("/admin/add-subscriber");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="!min-h-screen !flex !items-center !justify-center !bg-gradient-to-br !from-neutral-50 !via-white !to-neutral-100 !px-4 !py-8">
      <div className="!w-full !max-w-5xl !flex !flex-col md:!flex-row !bg-white !rounded-3xl !shadow-2xl !shadow-neutral-900/10 !overflow-hidden !border !border-neutral-100">
        
        {/* Left Image Section */}
        <div className="!hidden md:!flex md:!w-1/2 !relative !min-h-[660px] !flex-col !justify-end !bg-neutral-950 !p-10">
          <img
            src="/assets/images/featuers/featuer1.jpg"
            alt="Recreators Design studio"
            className="!absolute !inset-0 !h-full !w-full !object-cover !opacity-80"
            width={600}
            height={800}
          />
          <div className="!absolute !inset-0 !bg-gradient-to-t !from-black/80 !via-black/30 !to-transparent" />
          <div className="!relative !z-10 !text-white">
            <div className="!flex !items-center !gap-2.5">
              <div className="!flex !h-10 !w-10 !items-center !justify-center !rounded-xl !bg-gradient-to-br !from-[#FF9A2E] !via-[#F04423] !to-[#E61C6D] !text-lg !font-black !text-white !shadow-lg !shadow-[#F04423]/30">
                R
              </div>
              <span className="!text-xl !font-bold !tracking-tight">
                Recreators<span className="!font-light !text-white/70">Design</span>
              </span>
            </div>
            <p className="!mt-3 !max-w-xs !text-sm !leading-relaxed !text-white/70">
              Packaging that refuses to blend in.
            </p>
          </div>
        </div>

        {/* Right Form Section */}
        <div className="!w-full md:!w-1/2 !p-8 md:!p-12 !flex !flex-col !justify-center">
          {/* Brand (mobile) */}
          <div className="!flex !justify-center !mb-7 md:!mb-6">
            <div className="!flex !items-center !gap-2.5">
              <div className="!flex !h-10 !w-10 !items-center !justify-center !rounded-xl !bg-gradient-to-br !from-[#FF9A2E] !via-[#F04423] !to-[#E61C6D] !text-lg !font-black !text-white !shadow-lg !shadow-[#F04423]/30">
                R
              </div>
              <span className="!text-xl !font-bold !tracking-tight !text-neutral-900">
                Recreators<span className="!font-light !text-neutral-500">Design</span>
              </span>
            </div>
          </div>

          <div className="!text-center !mb-6">
            <h2 className="!text-3xl !font-bold !text-neutral-900 !mb-2">Admin Login</h2>
            <p className="!text-sm !text-neutral-500">
              Enter your credentials to access the admin dashboard
            </p>
          </div>

          {/* Reserved error slot — prevents layout shift */}
          <div className="!min-h-[52px] !mb-4">
            {error && (
              <div className="!flex !items-start !gap-2 !rounded-xl !border !border-red-200 !bg-red-50 !px-3.5 !py-3 !text-red-700">
                <FiAlertCircle className="!mt-0.5 !h-4 !w-4 !flex-shrink-0" />
                <p className="!text-sm !leading-snug">{error}</p>
              </div>
            )}
          </div>

          <form onSubmit={handleLogin} className="!flex !flex-col !gap-5">
            {/* Email */}
            <div>
              <label htmlFor="email" className="!block !text-sm !font-medium !text-neutral-700 !mb-1.5">
                Email Address
              </label>
              <div className="!relative">
                <div className="!absolute !inset-y-0 !left-0 !pl-3.5 !flex !items-center !pointer-events-none">
                  <FiMail className="!h-5 !w-5 !text-neutral-400" />
                </div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="!w-full !pl-11 !pr-4 !py-3 !border !border-neutral-300 !rounded-xl !bg-neutral-50/50 focus:!bg-white focus:!outline-none focus:!ring-2 focus:!ring-[#F04423] focus:!border-[#F04423] !placeholder-neutral-400 !text-neutral-900 !transition-all"
                  placeholder="admin@example.com"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="!block !text-sm !font-medium !text-neutral-700 !mb-1.5">
                Password
              </label>
              <div className="!relative">
                <div className="!absolute !inset-y-0 !left-0 !pl-3.5 !flex !items-center !pointer-events-none">
                  <FiLock className="!h-5 !w-5 !text-neutral-400" />
                </div>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="!w-full !pl-11 !pr-12 !py-3 !border !border-neutral-300 !rounded-xl !bg-neutral-50/50 focus:!bg-white focus:!outline-none focus:!ring-2 focus:!ring-[#F04423] focus:!border-[#F04423] !placeholder-neutral-400 !text-neutral-900 !transition-all"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="!absolute !inset-y-0 !right-0 !pr-3.5 !flex !items-center"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <FiEyeOff className="!h-5 !w-5 !text-neutral-400 hover:!text-neutral-700" />
                  ) : (
                    <FiEye className="!h-5 !w-5 !text-neutral-400 hover:!text-neutral-700" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="!w-full !py-3.5 !bg-gradient-to-r !from-[#FF9A2E] !via-[#F04423] !to-[#E61C6D] !text-white !rounded-xl !text-base !font-semibold !shadow-lg !shadow-[#F04423]/30 hover:!-translate-y-0.5 hover:!brightness-110 focus:!outline-none focus:!ring-2 focus:!ring-offset-2 focus:!ring-[#F04423] !transition-all !duration-200 disabled:!opacity-70 disabled:!cursor-not-allowed disabled:hover:!translate-y-0 !flex !items-center !justify-center !gap-2"
            >
              {loading ? (
                <>
                  <svg className="!animate-spin !h-5 !w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Logging in...
                </>
              ) : (
                "Login to Dashboard"
              )}
            </button>
          </form>

          <div className="!mt-8 !text-center !text-xs !text-neutral-400">
            <p>© {new Date().getFullYear()} Recreators Design. All rights reserved.</p>
          </div>
        </div>
      </div>
    </div>
  );
}