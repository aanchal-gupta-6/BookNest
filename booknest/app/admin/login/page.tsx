
// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import {
//   BookOpen,
//   Eye,
//   EyeOff,
//   LockKeyhole,
//   Mail,
//   Loader2,
//   ShieldCheck,
// } from "lucide-react";

// export default function AdminLoginPage() {
//   const router = useRouter();

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   // async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
//   //   e.preventDefault();

//   //   setLoading(true);
//   //   setError("");

//   //   try {
//   //     const response = await fetch("/api/auth/login", {
//   //       method: "POST",
//   //       headers: {
//   //         "Content-Type": "application/json",
//   //       },
//   //       credentials: "same-origin",
//   //       body: JSON.stringify({ email, password }),
//   //     });

//   //     const data = await response.json();

//   //     if (!response.ok) {
//   //       throw new Error(data.message || "Login failed.");
//   //     }

//   //     router.replace("/admin/books");
//   //     router.refresh();
//   //   } catch (err) {
//   //     setError(
//   //       err instanceof Error ? err.message : "Unable to login."
//   //     );
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // }



  
// async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
//   e.preventDefault();

//   setLoading(true);
//   setError("");

//   try {
//     const response = await fetch("/api/auth/login", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json",
//       },
//       credentials: "same-origin",
//       body: JSON.stringify({ email, password }),
//     });

//     const data = await response.json();

//     if (!response.ok || !data.success) {
//       throw new Error(data.message || "Login failed.");
//     }

//     if (data.role === "admin") {
//       router.replace("/admin/books");
//     } else if (data.role === "user") {
//       router.replace("/library");
//     } else {
//       throw new Error("Unknown account type.");
//     }

//     router.refresh();
//   } catch (err) {
//     setError(
//       err instanceof Error ? err.message : "Unable to login."
//     );
//   } finally {
//     setLoading(false);
//   }
// }



//   return (
//     <main className="flex min-h-screen items-center justify-center bg-[#F7F5F0] px-5 py-10 text-[#243D30]">
//       <div className="w-full max-w-md">

//         {/* Brand */}
//         <div className="mb-8 text-center">
//           <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#244B3A] text-white shadow-lg">
//             <BookOpen size={30} />
//           </div>

//           <h1 className="text-3xl font-bold tracking-tight">
//             BookNest
//           </h1>

//           <p className="mt-2 text-sm text-[#7B857C]">
//             Admin Control Center
//           </p>
//         </div>

//         {/* Login Card */}
//         <div className="rounded-3xl border border-[#E5E1D8] bg-white p-7 shadow-sm sm:p-9">

//           <div className="mb-7">
//             <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#779477]">
//               <ShieldCheck size={16} />
//               Secure Administrator Access
//             </div>

//             <h2 className="text-2xl font-bold">
//               Welcome back
//             </h2>

//             <p className="mt-2 text-sm text-[#858B84]">
//               Sign in to manage your BookNest library.
//             </p>
//           </div>

//           <form onSubmit={handleLogin} className="space-y-5">

//             {/* Email */}
//             <div>
//               <label className="mb-2 block text-sm font-semibold">
//                 Email address
//               </label>

//               <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#244B3A]">
//                 <Mail size={18} className="text-[#89958E]" />

//                 <input
//                   type="email"
//                   required
//                   autoComplete="username"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   placeholder="admin@booknest.com"
//                   className="h-12 w-full bg-transparent text-sm outline-none"
//                 />
//               </div>
//             </div>

//             {/* Password */}
//             <div>
//               <label className="mb-2 block text-sm font-semibold">
//                 Password
//               </label>

//               <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#244B3A]">
//                 <LockKeyhole size={18} className="text-[#89958E]" />

//                 <input
//                   type={showPassword ? "text" : "password"}
//                   required
//                   autoComplete="current-password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   placeholder="Enter your password"
//                   className="h-12 w-full bg-transparent text-sm outline-none"
//                 />

//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   aria-label={showPassword ? "Hide password" : "Show password"}
//                   className="text-[#89958E] hover:text-[#244B3A]"
//                 >
//                   {showPassword ? (
//                     <EyeOff size={18} />
//                   ) : (
//                     <Eye size={18} />
//                   )}
//                 </button>
//               </div>
//             </div>

//             {error && (
//               <div
//                 role="alert"
//                 className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
//               >
//                 {error}
//               </div>
//             )}

//             {/* Submit */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#244B3A] font-semibold text-white transition hover:bg-[#193B2B] disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {loading ? (
//                 <>
//                   <Loader2 size={18} className="animate-spin" />
//                   Signing in...
//                 </>
//               ) : (
//                 "Sign in to Dashboard"
//               )}
//             </button>


              
//               <p className="mt-5 text-center text-sm text-[#858B84]">
//   Don't have an account?{" "}
//   <button
//     type="button"
//     onClick={() => router.push("/register")}
//     className="font-semibold text-[#244B3A] hover:underline"
//   >
//     Create account
//   </button>
// </p>


//           </form>

//           <div className="mt-7 border-t border-[#EEECE5] pt-5 text-center">
//             <p className="text-xs text-[#92978F]">
//               <LockKeyhole size={12} className="mr-1 inline" />
//               Protected BookNest administrator access
//             </p>
//           </div>
//         </div>

//         {/* <p className="mt-6 text-center text-xs text-[#92978F]">
//           © {new Date().getFullYear()} BookNest. All rights reserved.
//         </p> */}

//         <p className="mt-6 text-center text-xs text-[#92978F]">
//   © 2026 BookNest. All rights reserved.
// </p>
//       </div>
//     </main>
//   );
// }









// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import {
//   BookOpen,
//   Eye,
//   EyeOff,
//   LockKeyhole,
//   Mail,
//   User,
//   Loader2,
//   ShieldCheck,
// } from "lucide-react";

// type AuthMode = "login" | "register";

// export default function AdminLoginPage() {
//   const router = useRouter();

//   const [mode, setMode] = useState<AuthMode>("login");

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   // const [forgotPassword, setForgotPassword] = useState(false);

//   const [success, setSuccess] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

// // const [message, setMessage] = useState("");


//   function switchMode(nextMode: AuthMode) {
//     setMode(nextMode);
//     setError("");
//     setPassword("");
//     setConfirmPassword("");
//   }

//   async function handleSubmit(
//     e: React.FormEvent<HTMLFormElement>
//   ) {
//     e.preventDefault();

//     setLoading(true);
//     setError("");

//     try {
//       if (mode === "register") {
//         if (password !== confirmPassword) {
//           throw new Error("Passwords do not match.");
//         }

//         if (password.length < 8) {
//           throw new Error(
//             "Password must contain at least 8 characters."
//           );
//         }
//       }

//       const endpoint =
//         mode === "login"
//           ? "/api/auth/login"
//           : "/api/auth/register";

//       const body =
//         mode === "login"
//           ? { email, password }
//           : { name, email, password };

//       const response = await fetch(endpoint, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         credentials: "same-origin",
//         body: JSON.stringify(body),
//       });

//       const data = await response.json();

//       if (!response.ok || !data.success) {
//         throw new Error(
//           data.message ||
//             (mode === "login"
//               ? "Login failed."
//               : "Registration failed.")
//         );
//       }

//       // if (mode === "register") {
//       //   router.replace("/library");
//       // } else if (data.role === "admin") {
//       //   router.replace("/admin/books");
//       // } else if (data.role === "user") {
//       //   router.replace("/library");
//       // } else {
//       //   throw new Error("Unknown account type.");
//       // }

//       // router.refresh();

// if (mode === "register") {
//   setSuccess("Account created successfully! Please sign in.");
//   setMode("login");

//   setPassword("");
//   setConfirmPassword("");
//   setName("");

//   return;
// }

// if (data.role === "admin") {
//   router.replace("/admin/books");
// } else if (data.role === "user") {
//   router.replace("/");
// } else {
//   throw new Error("Unknown account type.");
// }

// router.refresh();

//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong."
//       );
//     } finally {
//       setLoading(false);
//     }
//   }
//   return (
//     <main className="flex min-h-screen items-center justify-center bg-[#F7F5F0] px-5 py-10 text-[#243D30]">
//       <div className="w-full max-w-md">

//         {/* Brand */}
//         <div className="mb-8 text-center">
//           <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#244B3A] text-white shadow-lg">
//             <BookOpen size={30} />
//           </div>

//           <h1 className="text-3xl font-bold tracking-tight">
//             BookNest
//           </h1>

//           <p className="mt-2 text-sm text-[#7B857C]">
//             Your personal reading space
//           </p>
//         </div>

//         {/* Auth Card */}
//         <div className="rounded-3xl border border-[#E5E1D8] bg-white p-7 shadow-sm sm:p-9">

//           {/* Tabs */}
//           <div className="mb-7 grid grid-cols-2 rounded-xl bg-[#F5F4EF] p-1">
//             <button
//               type="button"
//               onClick={() => switchMode("login")}
//               className={`rounded-lg py-3 text-sm font-semibold transition ${
//                 mode === "login"
//                   ? "bg-[#244B3A] text-white shadow-sm"
//                   : "text-[#7B857C] hover:text-[#244B3A]"
//               }`}
//             >
//               Sign In
//             </button>

//             <button
//               type="button"
//               onClick={() => switchMode("register")}
//               className={`rounded-lg py-3 text-sm font-semibold transition ${
//                 mode === "register"
//                   ? "bg-[#244B3A] text-white shadow-sm"
//                   : "text-[#7B857C] hover:text-[#244B3A]"
//               }`}
//             >
//               Create Account
//             </button>
//           </div>

//           {/* Heading */}
//           <div className="mb-7">
//             <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#779477]">
//               {mode === "login" ? (
//                 <>
//                   <ShieldCheck size={16} />
//                   Secure Account Access
//                 </>
//               ) : (
//                 <>
//                   <BookOpen size={16} />
//                   Join BookNest
//                 </>
//               )}
//             </div>

//             <h2 className="text-2xl font-bold">
//               {mode === "login"
//                 ? "Welcome back"
//                 : "Create your account"}
//             </h2>

//             <p className="mt-2 text-sm text-[#858B84]">
//               {mode === "login"
//                 ? "Sign in to continue your reading journey."
//                 : "Create an account and start exploring books."}
//             </p>
//           </div>

//           {/* Form */}
//           <form onSubmit={handleSubmit} className="space-y-5">

//             {/* Name */}
//             {mode === "register" && (
//               <div>
//                 <label className="mb-2 block text-sm font-semibold">
//                   Full name
//                 </label>

//                 <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#244B3A]">
//                   <User
//                     size={18}
//                     className="text-[#89958E]"
//                   />

//                   <input
//                     type="text"
//                     required
//                     maxLength={100}
//                     autoComplete="name"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     placeholder="Enter your full name"
//                     className="h-12 w-full bg-transparent text-sm outline-none"
//                   />
//                 </div>
//               </div>
//             )}

//             {/* Email */}
//             <div>
//               <label className="mb-2 block text-sm font-semibold">
//                 Email address
//               </label>

//               <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#244B3A]">
//                 <Mail
//                   size={18}
//                   className="text-[#89958E]"
//                 />

//                 <input
//                   type="email"
//                   required
//                   autoComplete="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   placeholder="you@example.com"
//                   className="h-12 w-full bg-transparent text-sm outline-none"
//                 />
//               </div>
//             </div>

//             {/* Password */}
//             <div>
//               <label className="mb-2 block text-sm font-semibold">
//                 Password
//               </label>

//               <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#244B3A]">
//                 <LockKeyhole
//                   size={18}
//                   className="text-[#89958E]"
//                 />

//                 <input
//                   type={showPassword ? "text" : "password"}
//                   required
//                   minLength={mode === "register" ? 8 : undefined}
//                   maxLength={128}
//                   autoComplete={
//                     mode === "login"
//                       ? "current-password"
//                       : "new-password"
//                   }
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   placeholder="Enter your password"
//                   className="h-12 w-full bg-transparent text-sm outline-none"
//                 />

//                 {/* <button
//                   type="button"
//                   onClick={() =>
//                     setShowPassword(!showPassword)
//                   }
//                   aria-label={
//                     showPassword
//                       ? "Hide password"
//                       : "Show password"
//                   }
//                   className="text-[#89958E] hover:text-[#244B3A]"
//                 >
//                   {showPassword ? (
//                     <EyeOff size={18} />
//                   ) : (
//                     <Eye size={18} />
//                   )}
//                 </button> */}
//               </div>
//             </div>

//             {/* Confirm Password */}
//             {mode === "register" && (
//               <div>
//                 <label className="mb-2 block text-sm font-semibold">
//                   Confirm password
//                 </label>

//                 <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#244B3A]">
//                   <LockKeyhole
//                     size={18}
//                     className="text-[#89958E]"
//                   />

//                   <input
//                     type="password"
//                     required
//                     maxLength={128}
//                     autoComplete="new-password"
//                     value={confirmPassword}
//                     onChange={(e) =>
//                       setConfirmPassword(e.target.value)
//                     }
//                     placeholder="Confirm your password"
//                     className="h-12 w-full bg-transparent text-sm outline-none"
//                   />
//                 </div>
//               </div>
//             )}

//             {/* Forgot Password */}
//             {mode === "login" && (
//               <div className="flex justify-end">
//                 <button
//                   type="button"
//                   onClick={() =>
//                     router.push("/forgot-password")
//                   }
//                   className="text-xs font-semibold text-[#244B3A] hover:underline"
//                 >
//                   Forgot password?
//                 </button>
//               </div>
//             )}

//             {/* Error */}
//             {error && (
//               <div
//                 role="alert"
//                 className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700"
//               >
//                 {error}
//               </div>
//             )}

//             {/* Submit */}
//             <button
//               type="submit"
//               disabled={loading}
//               className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#244B3A] font-semibold text-white transition hover:bg-[#193B2B] disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {loading ? (
//                 <>
//                   <Loader2
//                     size={18}
//                     className="animate-spin"
//                   />
//                   {mode === "login"
//                     ? "Signing in..."
//                     : "Creating account..."}
//                 </>
//               ) : mode === "login" ? (
//                 "Sign In"
//               ) : (
//                 "Create Account"
//               )}
//             </button>
//           </form>

//           {/* Bottom Link */}
//           <div className="mt-7 border-t border-[#EEECE5] pt-5 text-center">
//             <p className="text-sm text-[#858B84]">
//               {mode === "login"
//                 ? "New to BookNest?"
//                 : "Already have an account?"}

//               {" "}

//               <button
//                 type="button"
//                 onClick={() =>
//                   switchMode(
//                     mode === "login" ? "register" : "login"
//                   )
//                 }
//                 className="font-semibold text-[#244B3A] hover:underline"
//               >
//                 {mode === "login"
//                   ? "Create account"
//                   : "Sign in"}
//               </button>
//             </p>
//           </div>
//         </div>

//         {/* Footer */}
//         <p className="mt-6 text-center text-xs text-[#92978F]">
//           <LockKeyhole
//             size={12}
//             className="mr-1 inline"
//           />
//           Secure BookNest account access
//         </p>

//         <p className="mt-2 text-center text-xs text-[#92978F]">
//           © 2026 BookNest. All rights reserved.
//         </p>
//       </div>
//     </main>
//   );
// }



"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  User,
  Loader2,
  ShieldCheck,
} from "lucide-react";

type AuthMode = "login" | "register";

export default function AdminLoginPage() {
  const router = useRouter();

  const [mode, setMode] = useState<AuthMode>("login");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [forgotPassword, setForgotPassword] = useState(false);

  const [success, setSuccess] = useState("");
  const [message, setMessage] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function switchMode(nextMode: AuthMode) {
    setMode(nextMode);
    setError("");
    setSuccess("");
    setMessage("");
    setPassword("");
    setConfirmPassword("");
    setForgotPassword(false);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (mode === "register") {
        if (password !== confirmPassword) {
          throw new Error("Passwords do not match.");
        }

        if (password.length < 8) {
          throw new Error(
            "Password must contain at least 8 characters."
          );
        }
      }

      const endpoint =
        mode === "login"
          ? "/api/auth/login"
          : "/api/auth/register";

      const body =
        mode === "login"
          ? { email, password }
          : { name, email, password };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        body: JSON.stringify(body),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message ||
            (mode === "login"
              ? "Login failed."
              : "Registration failed.")
        );
      }

      if (mode === "register") {
        setSuccess(
          "Account created successfully! Please sign in."
        );

        setMode("login");
        setPassword("");
        setConfirmPassword("");
        setName("");

        return;
      }

      if (data.role === "admin") {
        router.replace("/admin/books");
      } else if (data.role === "user") {
        router.replace("/");
      } else {
        throw new Error("Unknown account type.");
      }

      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword(
    e: FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        "/api/auth/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "same-origin",
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(
          data.message || "Unable to send reset link."
        );
      }

      setMessage(
        data.message ||
          "If an account exists with this email, a password reset link has been sent."
      );
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F5F0] px-5 py-10 text-[#243D30] dark:bg-[#101713] dark:text-[#E8F1EB]">
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#244B3A] text-white shadow-lg">
            <BookOpen size={30} />
          </div>

          <h1 className="text-3xl font-bold tracking-tight">
            BookNest
          </h1>

          <p className="mt-2 text-sm text-[#7B857C] dark:text-[#9AAEA2]">
            Your personal reading space
          </p>
        </div>

        {/* Auth Card */}
        <div className="rounded-3xl border border-[#E5E1D8] bg-white p-7 shadow-sm dark:border-[#34443A] dark:bg-[#1B251F] sm:p-9">
          {/* Forgot Password Form */}
          {forgotPassword ? (
            <form
              onSubmit={handleForgotPassword}
              className="space-y-5"
            >
              <button
                type="button"
                onClick={() => {
                  setForgotPassword(false);
                  setError("");
                  setMessage("");
                }}
                className="mb-2 text-sm font-semibold text-[#0e925d] hover:underline"
              >
                ← Back to sign in
              </button>

              <div>
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#779477]">
                  <ShieldCheck size={16} />
                  Account Recovery
                </div>

                <h2 className="text-2xl font-bold">
                  Forgot password?
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#858B84] dark:text-[#9AAEA2]">
                  Enter your email address and we’ll send you
                  a password reset link.
                </p>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="forgot-email"
                  className="mb-2 block text-sm font-semibold"
                >
                  Email address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#0e925d] dark:border-[#34443A]">
                  <Mail
                    size={18}
                    className="text-[#89958E]"
                  />

                  <input
                    id="forgot-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-12 w-full bg-transparent text-sm outline-none"
                  />
                </div>
              </div>

              {/* Success Message */}
              {message && (
                <div
                  role="status"
                  className="rounded-xl border border-[#0e925d]/20 bg-[#0e925d]/10 p-3 text-sm text-[#0e925d]"
                >
                  {message}
                </div>
              )}

              {/* Error */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
                >
                  {error}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#244B3A] font-semibold text-white transition hover:bg-[#193B2B] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                    Sending reset link...
                  </>
                ) : (
                  "Send reset link"
                )}
              </button>
            </form>
          ) : (
            <>
              {/* Tabs */}
              <div className="mb-7 grid grid-cols-2 rounded-xl bg-[#F5F4EF] p-1 dark:bg-[#26332B]">
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className={`rounded-lg py-3 text-sm font-semibold transition ${
                    mode === "login"
                      ? "bg-[#244B3A] text-white shadow-sm"
                      : "text-[#7B857C] hover:text-[#244B3A] dark:hover:text-[#E8F1EB]"
                  }`}
                >
                  Sign In
                </button>

                <button
                  type="button"
                  onClick={() => switchMode("register")}
                  className={`rounded-lg py-3 text-sm font-semibold transition ${
                    mode === "register"
                      ? "bg-[#244B3A] text-white shadow-sm"
                      : "text-[#7B857C] hover:text-[#244B3A] dark:hover:text-[#E8F1EB]"
                  }`}
                >
                  Create Account
                </button>
              </div>

              {/* Heading */}
              <div className="mb-7">
                <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#779477]">
                  {mode === "login" ? (
                    <>
                      <ShieldCheck size={16} />
                      Secure Account Access
                    </>
                  ) : (
                    <>
                      <BookOpen size={16} />
                      Join BookNest
                    </>
                  )}
                </div>

                <h2 className="text-2xl font-bold">
                  {mode === "login"
                    ? "Welcome back"
                    : "Create your account"}
                </h2>

                <p className="mt-2 text-sm text-[#858B84] dark:text-[#9AAEA2]">
                  {mode === "login"
                    ? "Sign in to continue your reading journey."
                    : "Create an account and start exploring books."}
                </p>
              </div>

              {/* Login / Register Form */}
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                {/* Name */}
                {mode === "register" && (
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Full name
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#0e925d] dark:border-[#34443A]">
                      <User
                        size={18}
                        className="text-[#89958E]"
                      />

                      <input
                        id="name"
                        type="text"
                        required
                        maxLength={100}
                        autoComplete="name"
                        value={name}
                        onChange={(e) =>
                          setName(e.target.value)
                        }
                        placeholder="Enter your full name"
                        className="h-12 w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Email address
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#0e925d] dark:border-[#34443A]">
                    <Mail
                      size={18}
                      className="text-[#89958E]"
                    />

                    <input
                      id="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) =>
                        setEmail(e.target.value)
                      }
                      placeholder="you@example.com"
                      className="h-12 w-full bg-transparent text-sm outline-none"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-semibold"
                  >
                    Password
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#0e925d] dark:border-[#34443A]">
                    <LockKeyhole
                      size={18}
                      className="text-[#89958E]"
                    />

                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={
                        mode === "register" ? 8 : undefined
                      }
                      maxLength={128}
                      autoComplete={
                        mode === "login"
                          ? "current-password"
                          : "new-password"
                      }
                      value={password}
                      onChange={(e) =>
                        setPassword(e.target.value)
                      }
                      placeholder="Enter your password"
                      className="h-12 w-full bg-transparent text-sm outline-none"
                    />

                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      aria-label={
                        showPassword
                          ? "Hide password"
                          : "Show password"
                      }
                      className="text-[#89958E] hover:text-[#0e925d]"
                    >
                      {showPassword ? (
                        <EyeOff size={18} />
                      ) : (
                        <Eye size={18} />
                      )}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                {mode === "register" && (
                  <div>
                    <label
                      htmlFor="confirm-password"
                      className="mb-2 block text-sm font-semibold"
                    >
                      Confirm password
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-[#E5E1D8] px-4 focus-within:border-[#0e925d] dark:border-[#34443A]">
                      <LockKeyhole
                        size={18}
                        className="text-[#89958E]"
                      />

                      <input
                        id="confirm-password"
                        type="password"
                        required
                        maxLength={128}
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) =>
                          setConfirmPassword(e.target.value)
                        }
                        placeholder="Confirm your password"
                        className="h-12 w-full bg-transparent text-sm outline-none"
                      />
                    </div>
                  </div>
                )}

                {/* Forgot Password */}
                {mode === "login" && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setForgotPassword(true);
                        setError("");
                        setSuccess("");
                        setMessage("");
                      }}
                      className="text-xs font-semibold text-[#0e925d] hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                {/* Success */}
                {success && (
                  <div
                    role="status"
                    className="rounded-xl border border-[#0e925d]/20 bg-[#0e925d]/10 p-3 text-sm text-[#0e925d]"
                  >
                    {success}
                  </div>
                )}

                {/* Error */}
                {error && (
                  <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
                  >
                    {error}
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#244B3A] font-semibold text-white transition hover:bg-[#193B2B] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2
                        size={18}
                        className="animate-spin"
                      />
                      {mode === "login"
                        ? "Signing in..."
                        : "Creating account..."}
                    </>
                  ) : mode === "login" ? (
                    "Sign In"
                  ) : (
                    "Create Account"
                  )}
                </button>
              </form>

              {/* Bottom Link */}
              <div className="mt-7 border-t border-[#EEECE5] pt-5 text-center dark:border-[#34443A]">
                <p className="text-sm text-[#858B84] dark:text-[#9AAEA2]">
                  {mode === "login"
                    ? "New to BookNest?"
                    : "Already have an account?"}

                  {" "}

                  <button
                    type="button"
                    onClick={() =>
                      switchMode(
                        mode === "login"
                          ? "register"
                          : "login"
                      )
                    }
                    className="font-semibold text-[#0e925d] hover:underline"
                  >
                    {mode === "login"
                      ? "Create account"
                      : "Sign in"}
                  </button>
                </p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <p className="mt-6 text-center text-xs text-[#92978F] dark:text-[#84968A]">
          <LockKeyhole
            size={12}
            className="mr-1 inline"
          />
          Secure BookNest account access
        </p>

        <p className="mt-2 text-center text-xs text-[#92978F] dark:text-[#84968A]">
          © 2026 BookNest. All rights reserved.
        </p>
      </div>
    </main>
  );
}


