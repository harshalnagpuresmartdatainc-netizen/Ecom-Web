"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { registerUser, googleRegister, clearError } from "@/store/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { mergeCart } from "@/store/slices/cartSlice";
import { FaUserPlus, FaEye, FaEyeSlash } from "react-icons/fa";
import { GoogleLogin } from "@react-oauth/google";
import { toast } from "sonner";
import { cleanEnvVar } from "@/utils/envUtils";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({ email: "", password: "", confirmPassword: "" });
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, guestId, loading, error } = useSelector((state) => state.auth);
  const { cart } = useSelector((state) => state.cart);

  const redirect = searchParams.get("redirect") || "/";
  const isCheckoutRedirect = redirect.includes("checkout");

  useEffect(() => { dispatch(clearError()); }, [dispatch]);

  useEffect(() => {
    if (user) {
      if (cart?.items?.length > 0 && guestId) {
        dispatch(mergeCart({ guestId, user })).then(() => {
          router.push(isCheckoutRedirect ? "/checkout" : "/welcome");
        });
      } else {
        router.push(isCheckoutRedirect ? "/checkout" : "/welcome");
      }
    }
  }, [user, guestId, cart, router, isCheckoutRedirect, dispatch]);

  useEffect(() => {
    if (error) {
      const errorMessage = typeof error === "string" ? error : error?.error || error?.message || "Registration failed";
      toast.error(errorMessage, { duration: 3000 });
    }
  }, [error]);

  const validateForm = () => {
    const newErrors = { email: "", password: "", confirmPassword: "" };
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = "Email is invalid";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
    if (!confirmPassword) newErrors.confirmPassword = "Please confirm your password";
    else if (password !== confirmPassword) newErrors.confirmPassword = "Passwords do not match";
    setErrors(newErrors);
    return !Object.values(newErrors).some((err) => err !== "");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) { toast.error("Please fix the errors in the form", { duration: 2000 }); return; }
    const role = cleanEnvVar(process.env.NEXT_PUBLIC_DEFAULT_USER_ROLE) || "user";
    const result = await dispatch(registerUser({ email, password, role }));
    if (registerUser.rejected.match(result)) {
      const errorData = result.payload;
      if (errorData?.error?.toLowerCase().includes("email")) {
        setErrors((prev) => ({ ...prev, email: errorData.error }));
      }
    }
  };

  const handleGoogleSuccess = (credentialResponse) => {
    dispatch(googleRegister({ id_token: credentialResponse.credential }));
  };

  return (
    <section className="register-section flex items-center justify-center bg-black/5 px-auto lg:px-12 py-[42px] w-full h-auto" style={{ backgroundImage: `url(/images/login.png)`, backgroundSize: "cover", backgroundPosition: "center" }}>
      <div className="flex flex-col items-center justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="font-bold text-[30px] leading-[36px] tracking-normal mb-4 text-center">Join Our Fashion Community</h3>
        <p className="font-normal text-[20px] leading-[28px] text-center text-[#374151] [text-shadow:0px_4px_4px_#00000040] mb-[34px]">Create your account in seconds with secure authentication.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="pt-[30px] pr-[49px] pb-[30px] pl-[49px] gap-[32px] bg-white/60 backdrop-blur-xl opacity-100 rounded-[24px] border border-[#FFFFFFB2]">
            <p className="font-normal text-[24px] leading-[32px] tracking-normal text-center text-[#1F2937] mb-2">Create Account</p>
            <p className="font-normal text-[16px] leading-[24px] tracking-normal text-center text-[#4B5563] mb-8">Start your fashion journey today</p>
            <form onSubmit={handleSubmit}>
              <div className="mb-[26px]">
                <label className="block font-normal text-[14px] leading-[100%] tracking-normal text-[#374151] mb-2">Email Address</label>
                <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); if (errors.email) setErrors((prev) => ({ ...prev, email: "" })); }} className={`flex items-center pl-4 w-full h-[48px] rounded-[50px] bg-white border ${errors.email ? "border-red-500" : "border-[#E5E7EB]"} focus:outline focus:outline-1 focus:outline-[#4B5563]`} placeholder="Enter your email" />
                {errors.email && <p className="text-red-500 text-xs mt-1 ml-2">{errors.email}</p>}
              </div>
              <div className="mb-[26px]">
                <label className="block font-normal text-[14px] leading-[100%] tracking-normal text-[#374151] mb-2">Password</label>
                <div className="relative">
                  <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => { setPassword(e.target.value); if (errors.password) setErrors((prev) => ({ ...prev, password: "" })); }} className={`flex items-center pl-4 pr-12 w-full h-[48px] rounded-[50px] bg-white border ${errors.password ? "border-red-500" : "border-[#E5E7EB]"} focus:outline focus:outline-1 focus:outline-[#4B5563]`} placeholder="Create a password" />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4B5563] hover:text-[#374151] transition-colors" aria-label={showPassword ? "Hide password" : "Show password"}>
                    {showPassword ? <FaEyeSlash className="w-5 h-5" /> : <FaEye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && <p className="text-red-500 text-xs mt-1 ml-2">{errors.password}</p>}
              </div>
              <div className="mb-[26px]">
                <label className="block font-normal text-[14px] leading-[100%] tracking-normal text-[#374151] mb-2">Confirm Password</label>
                <div className="relative">
                  <input type={showConfirmPassword ? "text" : "password"} value={confirmPassword} onChange={(e) => { setConfirmPassword(e.target.value); if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: "" })); }} className={`flex items-center pl-4 pr-12 w-full h-[48px] rounded-[50px] bg-white border ${errors.confirmPassword ? "border-red-500" : "border-[#E5E7EB]"} focus:outline focus:outline-1 focus:outline-[#4B5563]`} placeholder="Confirm password" />
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4B5563] hover:text-[#374151] transition-colors" aria-label={showConfirmPassword ? "Hide password" : "Show password"}>
                    {showConfirmPassword ? <FaEyeSlash className="w-5 h-5" /> : <FaEye className="w-5 h-5" />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="text-red-500 text-xs mt-1 ml-2">{errors.confirmPassword}</p>}
              </div>
              <button type="submit" className="flex items-center justify-center gap-2 rounded-[50px] bg-[linear-gradient(90deg,#2B2B2B_0%,#DDAE8C_100%)] border border-[#E5E7EB] font-bold text-[18px] leading-[100%] text-center text-white w-full h-[48px] mb-6">
                <FaUserPlus className="w-6 h-6 text-white" />
                {loading ? "Loading..." : "Create Account"}
              </button>
              <div className="flex items-center gap-4 w-full mb-6">
                <div className="flex-1 h-px bg-[#4B5563]/40"></div>
                <span className="text-[14px] font-normal text-[#4B5563]">or continue with</span>
                <div className="flex-1 h-px bg-[#4B5563]/40"></div>
              </div>
              <div className="w-full mb-6 flex items-center justify-center">
                <GoogleLogin onSuccess={handleGoogleSuccess} onError={() => toast.error("Google registration failed")} text="signup_with" />
              </div>
              <p className="font-normal text-[14px] leading-[100%] tracking-normal text-center text-[#4B5563]">
                {"Already have an account? "}
                <Link href={`/login?redirect=${encodeURIComponent(redirect)}`} className="font-normal text-[14px] leading-[20px] text-center text-[#C98A5C]">Login</Link>
              </p>
            </form>
          </div>
          <div className="flex flex-col gap-[38px] justify-center">
            <div className="flex flex-col gap-3 p-5 bg-white/60 backdrop-blur-xl rounded-[24px] border border-[#FFFFFFB2]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-[12px] bg-gradient-to-r from-[#8B5CF6] to-[#EC4899]">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2.18l6 2.67v5.37c0 4.52-2.88 8.94-6 9.93-3.12-.99-6-5.41-6-9.93V5.85l6-2.67z" /></svg>
                </div>
                <h3 className="font-normal text-[20px] leading-[28px] text-right text-[#1F2937]">Secure Authentication</h3>
              </div>
              <p className="font-normal text-[16px] leading-[24px] text-[#4B5563] ml-[60px]">Firebase-powered security with industry-standard encryption and session management.</p>
            </div>
            <div className="flex flex-col gap-3 p-5 bg-white/60 backdrop-blur-xl rounded-[24px] border border-[#FFFFFFB2]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-[12px] bg-gradient-to-r from-[#14B8A6] to-[#6366F1]">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M13 2L3 14h9v8l10-12h-9z" /></svg>
                </div>
                <h3 className="font-normal text-[20px] leading-[28px] text-right text-[#1F2937]">Instant Access</h3>
              </div>
              <p className="font-normal text-[16px] leading-[24px] text-[#4B5563] ml-[60px]">Quick registration process with email verification and seamless Google OAuth integration.</p>
            </div>
            <div className="flex flex-col gap-3 p-5 bg-white/60 backdrop-blur-xl rounded-[24px] border border-[#FFFFFFB2]">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 flex items-center justify-center rounded-[12px] bg-gradient-to-r from-[#F97316] to-[#EC4899]">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 12c2.7 0 5-2.3 5-5s-2.3-5-5-5-5 2.3-5 5 2.3 5 5 5zm0 2c-3.3 0-10 1.7-10 5v3h20v-3c0-3.3-6.7-5-10-5z" /></svg>
                </div>
                <h3 className="font-normal text-[20px] leading-[28px] text-right text-[#1F2937]">Community Access</h3>
              </div>
              <p className="font-normal text-[16px] leading-[24px] text-[#4B5563] ml-[60px]">Join thousands of fashion enthusiasts and unlock exclusive features and content.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
