
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Camera,
  UserRound,
  Mail,
  Phone,
  FileText,
  BookOpen,
  Check,
  Loader2,
  X,
} from "lucide-react";

const interests = [
  "Fiction",
  "Business",
  "Finance",
  "Self Help",
  "Technology",
  "Non-Fiction",
  "Biography",
  "Psychology",
  "Education",
  "History",
  "Science",
  "Romance",
  "Mystery",
  "Spiritual",
];

type Profile = {
  name: string;
  email: string;
  phone: string;
  bio: string;
  avatar: string;
  interests: string[];
};

export default function EditProfilePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState<Profile>({
    name: "",
    email: "",
    phone: "",
    bio: "",
    avatar: "",
    interests: [],
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [initialProfile, setInitialProfile] = useState<Profile | null>(null);

  useEffect(() => {
  //   const loadProfile = async () => {
  //     try {
  //       const response = await fetch("/api/auth/me", {
  //         cache: "no-store",
  //       });

  //       const data = await response.json();

  //       if (!response.ok) {
  //         throw new Error(data.message || "Unable to load profile.");
  //       }

  //       const account = data.user || data.admin;

  //       if (!account) {
  //         throw new Error("Please sign in to edit your profile.");
  //       }


  //       setProfile({
  //         name: account.name || account.fullName || "",
  //         email: account.email || "",
  //         phone: account.phone || "",
  //         bio: account.bio || "",
  //         // avatar: account.avatar || account.profileImage || "",
  //         avatar: account.avatarStorageKey
  // ? "/api/profile/avatar"
  // : account.avatar || account.profileImage || "",
  //         interests: account.interests || [],
  //       });
  //     } catch (err) {
  //       setError(
  //         err instanceof Error ? err.message : "Unable to load profile."
  //       );
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   loadProfile();


const loadProfile = async () => {
  try {
    const response = await fetch("/api/auth/me", {
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to load profile.");
    }

    const account = data.user || data.admin;

    if (account) {
      const loadedProfile = {
        name: account.name || account.fullName || "",
        email: account.email || "",
        phone: account.phone || "",
        bio: account.bio || "",
        avatar: account.avatarStorageKey
          ? "/api/profile/avatar"
          : account.avatar || account.profileImage || "",
        interests: account.interests || [],
      };

      setProfile(loadedProfile);
      setInitialProfile(loadedProfile);
    }
  } catch (err) {
    setError(
      err instanceof Error ? err.message : "Unable to load profile."
    );
  } finally {
    setLoading(false);
  }
};

loadProfile();


  }, []);

  const updateField = (field: keyof Profile, value: string) => {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const toggleInterest = (interest: string) => {
    setProfile((previous) => ({
      ...previous,
      interests: previous.interests.includes(interest)
        ? previous.interests.filter((item) => item !== interest)
        : [...previous.interests, interest],
    }));
  };

  const handlePhotoChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Profile image must be smaller than 5 MB.");
      return;
    }

    setError("");
    setPhotoFile(file);

    const preview = URL.createObjectURL(file);

    setProfile((previous) => ({
      ...previous,
      avatar: preview,
    }));
  };

//   const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     setError("");
//     setSuccess("");

//     if (!profile.name.trim()) {
//       setError("Please enter your full name.");
//       return;
//     }

//     setSaving(true);

//     try {
//       const formData = new FormData();

//       // const formData = new FormData();

// formData.append("name", profile.name.trim());
// formData.append("phone", profile.phone.trim());
// formData.append("bio", profile.bio.trim());

// formData.append(
//   "interests",
//   JSON.stringify(profile.interests)
// );

// console.log("PHOTO FILE BEFORE UPLOAD:", photoFile);

// if (photoFile instanceof File) {
//   formData.append("avatar", photoFile);
// }

// console.log("FORM DATA AVATAR:", formData.get("avatar"));

//       formData.append("name", profile.name.trim());
//       formData.append("phone", profile.phone.trim());
//       formData.append("bio", profile.bio.trim());
//       formData.append("interests", JSON.stringify(profile.interests));
//       if (photoFile) {
//   setProfile((previous) => ({
//     ...previous,
//     avatar: `/api/profile/avatar?t=${Date.now()}`,
//   }));
// }


//       const response = await fetch("/api/profile", {
//         method: "PATCH",
//         body: formData,
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Unable to update profile.");
//       }

//       setSuccess("Your profile has been updated successfully.");
//       setPhotoFile(null);

//       if (data.user || data.profile) {
//         const account = data.user || data.profile;

//         setProfile((previous) => ({
//           ...previous,
//           name: account.name ?? previous.name,
//           phone: account.phone ?? previous.phone,
//           bio: account.bio ?? previous.bio,
      
//           avatar: account.avatar
//   ? account.avatar
//   : previous.avatar,
//           interests: account.interests ?? previous.interests,
//         }));
//       }
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong. Please try again."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };



const handleSave = async (
  event: React.FormEvent<HTMLFormElement>
) => {
  event.preventDefault();

  setError("");
  setSuccess("");

  if (!profile.name.trim()) {
    setError("Please enter your full name.");
    return;
  }

  if (!initialProfile) {
    setError("Profile is still loading. Please try again.");
    return;
  }

  // Check whether anything actually changed
  const hasChanges =
    profile.name.trim() !== initialProfile.name ||
    profile.phone.trim() !== initialProfile.phone ||
    profile.bio.trim() !== initialProfile.bio ||
    JSON.stringify(profile.interests) !==
      JSON.stringify(initialProfile.interests) ||
    photoFile !== null;

  // Stop if nothing changed
  if (!hasChanges) {
    setSuccess("No changes detected. Your profile is already up to date.");
    return;
  }

  setSaving(true);

  try {
    const formData = new FormData();

    formData.append("name", profile.name.trim());
    formData.append("phone", profile.phone.trim());
    formData.append("bio", profile.bio.trim());
    formData.append(
      "interests",
      JSON.stringify(profile.interests)
    );

    if (photoFile instanceof File) {
      formData.append("avatar", photoFile);
    }

    const response = await fetch("/api/profile", {
      method: "PATCH",
      body: formData,
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Unable to update profile."
      );
    }

    // Update initial state after successful save
    const updatedProfile: Profile = {
      ...profile,
      name: profile.name.trim(),
      phone: profile.phone.trim(),
      bio: profile.bio.trim(),
      avatar: photoFile
        ? `/api/profile/avatar?t=${Date.now()}`
        : profile.avatar,
    };

    setProfile(updatedProfile);
    setInitialProfile(updatedProfile);
    setPhotoFile(null);

    setSuccess("Your profile has been updated successfully.");

  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : "Something went wrong. Please try again."
    );
  } finally {
    setSaving(false);
  }
};

  const initials = profile.name
    ? profile.name
        .trim()
        .split(/\s+/)
        .map((part) => part[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "U";

    

  if (loading) {
    return (
  //      <main className="theme-bg flex min-h-screen items-center justify-center">
  // <div className="flex items-center gap-3 text-sm font-medium text-[var(--primary)]">
  //         <Loader2 className="animate-spin" size={20} />
  //         Loading profile...
  //       </div>
  //     </main>


  <main className="theme-bg theme-text min-h-screen">
  <div className="mx-auto max-w-5xl animate-pulse space-y-6 p-4 sm:p-6">
    {/* Profile Header */}
    <div className="flex items-center gap-4">
      <div className="h-20 w-20 rounded-full bg-[var(--surface-secondary)]" />
      <div className="flex-1 space-y-3">
        <div className="h-5 w-40 rounded bg-[var(--surface-secondary)]" />
        <div className="h-3 w-56 max-w-full rounded bg-[var(--surface-secondary)]" />
      </div>
    </div>

    {/* Profile Content */}
    <div className="rounded-2xl border theme-border p-5">
      <div className="mb-6 h-5 w-36 rounded bg-[var(--surface-secondary)]" />

      <div className="grid gap-5 sm:grid-cols-2">
        {[1, 2, 3, 4].map((item) => (
          <div key={item} className="space-y-2">
            <div className="h-3 w-24 rounded bg-[var(--surface-secondary)]" />
            <div className="h-10 rounded-lg bg-[var(--surface-secondary)]" />
          </div>
        ))}
      </div>
    </div>

    <div className="h-32 rounded-2xl bg-[var(--surface-secondary)]" />
  </div>
</main>
    );
  }

  return (

  <main className="min-h-screen theme-bg theme-text pb-28">
  <div className="mx-auto max-w-5xl px-4 sm:px-6">

    {/* Header */}
    <header className="sticky top-0 z-20 -mx-4 flex items-center gap-3 border-b theme-border bg-[var(--background)]/95 px-4 py-4 backdrop-blur-xl sm:-mx-6 sm:px-6">

       
          <Link
            href="/profile"
           
        className="flex h-10 w-10 items-center justify-center rounded-xl border theme-border theme-surface text-[var(--primary)] transition hover:bg-[var(--surface-hover)]"

        >
            <ArrowLeft size={19} />
          </Link>

          <div>
             <h1 className="text-lg font-bold theme-heading">Edit Profile</h1>
        <p className="text-xs theme-muted">
              Update your personal information
            </p>
          </div>
        </header>

        <form onSubmit={handleSave} className="pt-7">
             <section className="mb-7 rounded-3xl border theme-border theme-card p-6">
        <div className="flex flex-col items-center">
              <div className="relative">
                {profile.avatar ? (
                  <img
                    src={profile.avatar}
                    alt="Profile"
                   
                      className="h-28 w-28 rounded-full border-4 border-[var(--surface-secondary)] object-cover"
         
                  />
                ) : (
                
                   <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-[var(--surface-secondary)] bg-[#315443] text-3xl font-bold text-white">
                    {initials}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--card)] bg-[#315443] text-white shadow-md"

                  aria-label="Change profile photo"
                >
                  <Camera size={17} />
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </div>

            
               <h2 className="mt-4 text-base font-bold theme-heading">
                {profile.name || "Your Name"}
              </h2>

            
              <p className="mt-1 text-xs theme-muted">
                {profile.email}
              </p>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                
                className="mt-4 text-xs font-bold text-[var(--primary)]"
              >
                Change Profile Photo
              </button>

              
                 <p className="mt-2 text-[10px] theme-muted">
                JPG, PNG or WEBP · Maximum 5 MB
              </p>
            </div>
          </section>

          {/* Personal Information */}
          <section className="mb-7">
            <div className="mb-3">
         
              <h2 className="text-sm font-bold text-[var(--primary)]">
                PERSONAL INFORMATION
              </h2>
           
                <p className="mt-1 text-xs theme-muted">
                Your basic account information
              </p>
            </div>

           
               <div className="space-y-4 rounded-2xl border theme-border theme-card p-5">

              <div>
             
                 <label className="mb-2 block text-xs font-semibold theme-muted">
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                  
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                  />

                  <input
                    type="text"
                    value={profile.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Enter your full name"
                    

                  className="theme-input w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none focus:border-[var(--primary)]"
                 />
                </div>
              </div>

              <div>
              
                <label className="mb-2 block text-xs font-semibold theme-muted">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                  
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                  />

                  <input
                    type="email"
                    value={profile.email}
                    readOnly
                  
                  
                 className="theme-input w-full cursor-not-allowed rounded-xl border py-3 pl-10 pr-4 text-sm opacity-70 outline-none"
                 />
                </div>

                
                 <p className="mt-2 text-[10px] theme-muted">
                  Contact support if you need to change your email.
                </p>
              </div>

              <div>
               
                  <label className="mb-2 block text-xs font-semibold theme-muted">
                  Phone Number
                </label>

                <div className="relative">
                  <Phone
                    size={18}
                   
                     className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                  />

                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    placeholder="Enter phone number"
                    
                    
                 className="theme-input w-full rounded-xl border py-3 pl-10 pr-4 text-sm outline-none focus:border-[var(--primary)]"
                 />
                </div>
              </div>

              <div>
                {/* <label className="mb-2 block text-xs font-semibold text-[#657267]"> */}
                  <label className="mb-2 block text-xs font-semibold theme-muted">
                  About You
                </label>

                <div className="relative">
                  <FileText
                    size={18}
                    // className="absolute left-3 top-4 text-[#899084]"
                     className="absolute left-3 top-4 text-[var(--muted)]"
                  />

                  <textarea
                    rows={4}
                    maxLength={300}
                    value={profile.bio}
                    onChange={(e) => updateField("bio", e.target.value)}
                    placeholder="Tell us a little about yourself..."
                    // className="w-full resize-none rounded-xl border border-[#E8E7DF] bg-[#FAF9F5] py-3 pl-10 pr-4 text-sm outline-none focus:border-[#315443]"
                   className="theme-input w-full resize-none rounded-xl border py-3 pl-10 pr-4 text-sm outline-none focus:border-[var(--primary)]"
                  />
                </div>

                {/* <p className="mt-1 text-right text-[10px] text-[#92968C]"> */}
                  <p className="mt-1 text-right text-[10px] theme-muted">
                  {profile.bio.length}/300
                </p>
              </div>
            </div>
          </section>

          {/* Reading Interests */}
          <section className="mb-7">
            <div className="mb-3">
              {/* <h2 className="text-sm font-bold text-[#244B3A]"> */}
                <h2 className="text-sm font-bold text-[var(--primary)]">
                READING INTERESTS
              </h2>

              {/* <p className="mt-1 text-xs text-[#899084]"> */}
               <p className="mt-1 text-xs theme-muted">
                Select topics you enjoy reading
              </p>
            </div>

            {/* <div className="rounded-2xl border border-[#E8E7DF] bg-white p-5"> */}
               <div className="rounded-2xl border theme-border theme-card p-5">
              <div className="mb-4 flex items-center gap-2">
                <BookOpen size={18}  className="text-[var(--primary)]" />
                {/* <p className="text-xs font-medium text-[#657267]"> */}
                 <p className="text-xs font-medium theme-muted">
                  Choose your favourite categories
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => {
                  const selected = profile.interests.includes(interest);

                  return (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => toggleInterest(interest)}
                      // className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition 
                        className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition 
                        ${
                        selected
                          // ? "border-[#315443] bg-[#315443] text-white"
                          // : "border-[#E8E7DF] bg-[#FAF9F5] text-[#657267] hover:border-[#315443]"
                            ? "border-[#315443] bg-[#315443] text-white"
                      : "theme-chip hover:border-[var(--primary)]"
                      }`}
                    >
                      {selected && (
                        <Check size={12} className="mr-1 inline" />
                      )}
                      {interest}
                    </button>
                  );
                })}
              </div>

              {/* <p className="mt-4 text-[10px] text-[#92968C]"> */}
               <p className="mt-4 text-[10px] theme-muted">
                {profile.interests.length} interests selected
              </p>
            </div>
          </section>

          {/* Messages */}
          {error && (
            // <div className="mb-5 flex items-start gap-2 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
            <div className="mb-5 flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-500">
            <X size={17} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          {success && (
            // <div className="mb-5 flex items-start gap-2 rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-700">
                <div className="mb-5 flex items-start gap-2 rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-600">
              <Check size={17} className="mt-0.5 shrink-0" />
              {success}
            </div>
          )}

          {/* Actions */}
         
           <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            {/* <Link
              href="/profile"
              // className="flex items-center justify-center rounded-xl border border-[#E8E7DF] bg-white px-6 py-3.5 text-sm font-semibold text-[#657267] transition hover:bg-[#F2F4EF]"
            className="flex items-center justify-center rounded-xl border theme-border theme-card px-6 py-3.5 text-sm font-semibold theme-text transition hover:bg-[var(--surface-hover)]"

           >
              Cancel
            </Link> */}

            <button
              type="submit"
              disabled={saving}
              // className="flex items-center justify-center gap-2 rounded-xl bg-[#315443] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#244B3A] disabled:cursor-not-allowed disabled:opacity-60"
             className="flex items-center justify-center gap-2 rounded-xl bg-[#315443] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#244B3A] disabled:cursor-not-allowed disabled:opacity-60"

            >
              {saving ? (
                <>
                  <Loader2 size={17} className="animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  {/* <Check size={17} /> */}
                  Save 
                </>
              )}
            </button>
          </div>
        </form>

        {/* <p className="mt-8 text-center text-xs text-[#A0A398]"> */}
         <p className="mt-8 text-center text-xs theme-muted">
          Your BookNest profile, your reading identity.
        </p>
      </div>
    </main>
  );
}





// "use client";

// import { useEffect, useRef, useState } from "react";
// import Link from "next/link";
// import {
//   ArrowLeft,
//   Camera,
//   UserRound,
//   Mail,
//   Phone,
//   FileText,
//   BookOpen,
//   Check,
//   Loader2,
//   X,
// } from "lucide-react";

// const interests = [
//   "Fiction",
//   "Business",
//   "Finance",
//   "Self Help",
//   "Technology",
//   "Non-Fiction",
//   "Biography",
//   "Psychology",
//   "Education",
//   "History",
//   "Science",
//   "Romance",
//   "Mystery",
//   "Spiritual",
// ];

// type Profile = {
//   name: string;
//   email: string;
//   phone: string;
//   bio: string;
//   avatar: string;
//   interests: string[];
// };

// export default function EditProfilePage() {
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const previewUrlRef = useRef<string | null>(null);

//   const [profile, setProfile] = useState<Profile>({
//     name: "",
//     email: "",
//     phone: "",
//     bio: "",
//     avatar: "",
//     interests: [],
//   });

//   const [loading, setLoading] = useState(true);
//   const [confirming, setConfirming] = useState(false);
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [photoFile, setPhotoFile] = useState<File | null>(null);

//   useEffect(() => {
//     return () => {
//       if (previewUrlRef.current) {
//         URL.revokeObjectURL(previewUrlRef.current);
//       }
//     };
//   }, []);

//   useEffect(() => {
//     const loadProfile = async () => {
//       try {
//         const response = await fetch("/api/auth/me", {
//           cache: "no-store",
//         });

//         const data = await response.json();

//         if (!response.ok) {
//           throw new Error(data.message || "Unable to load profile.");
//         }

//         const account = data.user || data.admin;

//         if (!account) {
//           throw new Error("Please sign in to edit your profile.");
//         }

//         setProfile({
//           name: account.name || account.fullName || "",
//           email: account.email || "",
//           phone: account.phone || "",
//           bio: account.bio || "",
//           avatar: account.avatarStorageKey
//             ? "/api/profile/avatar"
//             : account.avatar || account.profileImage || "",
//           interests: account.interests || [],
//         });
//       } catch (err) {
//         setError(
//           err instanceof Error ? err.message : "Unable to load profile."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadProfile();
//   }, []);

//   const updateField = (field: keyof Profile, value: string) => {
//     setError("");
//     setSuccess("");
//     setProfile((previous) => ({
//       ...previous,
//       [field]: value,
//     }));
//   };

//   const toggleInterest = (interest: string) => {
//     setError("");
//     setSuccess("");
//     setProfile((previous) => ({
//       ...previous,
//       interests: previous.interests.includes(interest)
//         ? previous.interests.filter((item) => item !== interest)
//         : [...previous.interests, interest],
//     }));
//   };

//   const handlePhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const file = event.target.files?.[0];

//     if (!file) return;

//     if (!file.type.startsWith("image/")) {
//       setError("Please select a valid image.");
//       return;
//     }

//     if (file.size > 5 * 1024 * 1024) {
//       setError("Profile image must be smaller than 5 MB.");
//       return;
//     }

//     setError("");
//     setSuccess("");

//     if (previewUrlRef.current) {
//       URL.revokeObjectURL(previewUrlRef.current);
//     }

//     const preview = URL.createObjectURL(file);
//     previewUrlRef.current = preview;
//     setPhotoFile(file);

//     setProfile((previous) => ({
//       ...previous,
//       avatar: preview,
//     }));
//   };

//   // Step 1: Click "Save" -> validate and show "Proceed" + "Cancel"
//   const handleInitiateSave = () => {
//     setError("");
//     setSuccess("");

//     if (!profile.name.trim()) {
//       setError("Please enter your full name.");
//       return;
//     }

//     setConfirming(true);
//   };

//   // Erase all editable fields and return to the initial "Save" button
//   const handleClearFields = () => {
//     if (previewUrlRef.current) {
//       URL.revokeObjectURL(previewUrlRef.current);
//       previewUrlRef.current = null;
//     }

//     if (fileInputRef.current) {
//       fileInputRef.current.value = "";
//     }

//     setPhotoFile(null);
//     setConfirming(false);
//     setError("");
//     setSuccess("");

//     setProfile((previous) => ({
//       ...previous,
//       name: "",
//       phone: "",
//       bio: "",
//       avatar: "",
//       interests: [],
//     }));
//   };

//   // Step 2: Click "Proceed" -> actually save to the API
//   const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     setError("");
//     setSuccess("");

//     if (!profile.name.trim()) {
//       setError("Please enter your full name.");
//       setConfirming(false);
//       return;
//     }

//     setSaving(true);

//     try {
//       const formData = new FormData();
//       formData.append("name", profile.name.trim());
//       formData.append("phone", profile.phone.trim());
//       formData.append("bio", profile.bio.trim());
//       formData.append("interests", JSON.stringify(profile.interests));

//       if (photoFile instanceof File) {
//         formData.append("avatar", photoFile);
//       }

//       const response = await fetch("/api/profile", {
//         method: "PATCH",
//         body: formData,
//       });

//       const data = await response.json();

//       if (!response.ok) {
//         throw new Error(data.message || "Unable to update profile.");
//       }

//       const uploadedNewPhoto = Boolean(photoFile);
//       setSuccess("Your profile has been updated successfully.");
//       setPhotoFile(null);
//       setConfirming(false);

//       if (previewUrlRef.current) {
//         URL.revokeObjectURL(previewUrlRef.current);
//         previewUrlRef.current = null;
//       }

//       if (fileInputRef.current) {
//         fileInputRef.current.value = "";
//       }

//       const account = data.user || data.profile;

//       setProfile((previous) => ({
//         ...previous,
//         name: account?.name ?? previous.name,
//         phone: account?.phone ?? previous.phone,
//         bio: account?.bio ?? previous.bio,
//         avatar: uploadedNewPhoto
//           ? `/api/profile/avatar?t=${Date.now()}`
//           : account?.avatar || previous.avatar,
//         interests: account?.interests ?? previous.interests,
//       }));
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : "Something went wrong. Please try again."
//       );
//     } finally {
//       setSaving(false);
//     }
//   };

//   const initials = profile.name
//     ? profile.name
//         .trim()
//         .split(/\s+/)
//         .map((part) => part[0])
//         .join("")
//         .slice(0, 2)
//         .toUpperCase()
//     : "U";

//   if (loading) {
//     return (
//       <main className="theme-bg flex min-h-screen items-center justify-center">
//         <div className="flex items-center gap-3 text-sm font-medium text-[var(--primary)]">
//           <Loader2 className="animate-spin" size={20} />
//           Loading profile...
//         </div>
//       </main>
//     );
//   }

//   return (
//     <main className="min-h-screen theme-bg theme-text pb-28">
//       <div className="mx-auto max-w-3xl px-4 sm:px-6">
//         {/* Header */}
//         <header className="sticky top-0 z-20 -mx-4 flex items-center gap-3 border-b theme-border bg-[var(--background)]/95 px-4 py-4 backdrop-blur-xl sm:-mx-6 sm:px-6">
//           <Link
//             href="/profile"
//             aria-label="Back to profile"
//             className="flex h-10 w-10 items-center justify-center rounded-xl border theme-border theme-surface text-[var(--primary)] transition hover:bg-[var(--surface-hover)]"
//           >
//             <ArrowLeft size={19} />
//           </Link>

//           <div>
//             <h1 className="text-lg font-bold theme-heading">Edit Profile</h1>
//             <p className="text-xs theme-muted">
//               Update your personal information
//             </p>
//           </div>
//         </header>

//         <form onSubmit={handleSave} className="pt-7">
//           {/* Profile Photo */}
//           <section className="mb-7 rounded-3xl border theme-border theme-card p-6 shadow-sm">
//             <div className="flex flex-col items-center">
//               <div className="relative">
//                 {profile.avatar ? (
//                   <img
//                     src={profile.avatar}
//                     alt="Profile"
//                     className="h-28 w-28 rounded-full border-4 border-[var(--surface-secondary)] object-cover shadow-sm"
//                   />
//                 ) : (
//                   <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-[var(--surface-secondary)] bg-[#315443] text-3xl font-bold text-white shadow-sm">
//                     {initials}
//                   </div>
//                 )}

//                 <button
//                   type="button"
//                   onClick={() => fileInputRef.current?.click()}
//                   className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-[var(--card)] bg-[#315443] text-white shadow-md transition hover:scale-105 hover:bg-[#244B3A]"
//                   aria-label="Change profile photo"
//                 >
//                   <Camera size={17} />
//                 </button>

//                 <input
//                   ref={fileInputRef}
//                   type="file"
//                   accept="image/*"
//                   onChange={handlePhotoChange}
//                   className="hidden"
//                 />
//               </div>

//               <h2 className="mt-4 text-base font-bold theme-heading">
//                 {profile.name || "Your Name"}
//               </h2>

//               <p className="mt-1 text-xs theme-muted">{profile.email}</p>

//               <button
//                 type="button"
//                 onClick={() => fileInputRef.current?.click()}
//                 className="mt-4 text-xs font-bold text-[var(--primary)] transition hover:opacity-80"
//               >
//                 Change Profile Photo
//               </button>

//               <p className="mt-2 text-[10px] theme-muted">
//                 JPG, PNG or WEBP · Maximum 5 MB
//               </p>
//             </div>
//           </section>

//           {/* Personal Information */}
//           <section className="mb-7">
//             <div className="mb-3">
//               <h2 className="text-sm font-bold text-[var(--primary)]">
//                 PERSONAL INFORMATION
//               </h2>
//               <p className="mt-1 text-xs theme-muted">
//                 Your basic account information
//               </p>
//             </div>

//             <div className="space-y-4 rounded-2xl border theme-border theme-card p-5 shadow-sm">
//               <div>
//                 <label className="mb-2 block text-xs font-semibold theme-muted">
//                   Full Name
//                 </label>

//                 <div className="relative">
//                   <UserRound
//                     size={18}
//                     className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
//                   />

//                   <input
//                     type="text"
//                     value={profile.name}
//                     onChange={(e) => updateField("name", e.target.value)}
//                     placeholder="Enter your full name"
//                     className="theme-input w-full rounded-xl border py-3 pl-10 pr-4 text-sm transition outline-none focus:border-[var(--primary)]"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-2 block text-xs font-semibold theme-muted">
//                   Email Address
//                 </label>

//                 <div className="relative">
//                   <Mail
//                     size={18}
//                     className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
//                   />

//                   <input
//                     type="email"
//                     value={profile.email}
//                     readOnly
//                     className="theme-input w-full cursor-not-allowed rounded-xl border py-3 pl-10 pr-4 text-sm opacity-70 outline-none"
//                   />
//                 </div>

//                 <p className="mt-2 text-[10px] theme-muted">
//                   Contact support if you need to change your email.
//                 </p>
//               </div>

//               <div>
//                 <label className="mb-2 block text-xs font-semibold theme-muted">
//                   Phone Number
//                 </label>

//                 <div className="relative">
//                   <Phone
//                     size={18}
//                     className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
//                   />

//                   <input
//                     type="tel"
//                     value={profile.phone}
//                     onChange={(e) => updateField("phone", e.target.value)}
//                     placeholder="Enter phone number"
//                     className="theme-input w-full rounded-xl border py-3 pl-10 pr-4 text-sm transition outline-none focus:border-[var(--primary)]"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label className="mb-2 block text-xs font-semibold theme-muted">
//                   About You
//                 </label>

//                 <div className="relative">
//                   <FileText
//                     size={18}
//                     className="pointer-events-none absolute left-3 top-4 text-[var(--muted)]"
//                   />

//                   <textarea
//                     rows={4}
//                     maxLength={300}
//                     value={profile.bio}
//                     onChange={(e) => updateField("bio", e.target.value)}
//                     placeholder="Tell us a little about yourself..."
//                     className="theme-input w-full resize-none rounded-xl border py-3 pl-10 pr-4 text-sm transition outline-none focus:border-[var(--primary)]"
//                   />
//                 </div>

//                 <p className="mt-1 text-right text-[10px] theme-muted">
//                   {profile.bio.length}/300
//                 </p>
//               </div>
//             </div>
//           </section>

//           {/* Reading Interests */}
//           <section className="mb-7">
//             <div className="mb-3">
//               <h2 className="text-sm font-bold text-[var(--primary)]">
//                 READING INTERESTS
//               </h2>
//               <p className="mt-1 text-xs theme-muted">
//                 Select topics you enjoy reading
//               </p>
//             </div>

//             <div className="rounded-2xl border theme-border theme-card p-5 shadow-sm">
//               <div className="mb-4 flex items-center gap-2">
//                 <BookOpen size={18} className="text-[var(--primary)]" />
//                 <p className="text-xs font-medium theme-muted">
//                   Choose your favourite categories
//                 </p>
//               </div>

//               <div className="flex flex-wrap gap-2">
//                 {interests.map((interest) => {
//                   const selected = profile.interests.includes(interest);

//                   return (
//                     <button
//                       key={interest}
//                       type="button"
//                       aria-pressed={selected}
//                       onClick={() => toggleInterest(interest)}
//                       className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition active:scale-95 ${
//                         selected
//                           ? "border-[#315443] bg-[#315443] text-white"
//                           : "theme-chip hover:border-[var(--primary)]"
//                       }`}
//                     >
//                       {selected && <Check size={12} className="mr-1 inline" />}
//                       {interest}
//                     </button>
//                   );
//                 })}
//               </div>

//               <p className="mt-4 text-[10px] theme-muted">
//                 {profile.interests.length} interests selected
//               </p>
//             </div>
//           </section>

//           {/* Messages */}
//           {error && (
//             <div
//               role="alert"
//               className="mb-5 flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-500"
//             >
//               <X size={17} className="mt-0.5 shrink-0" />
//               {error}
//             </div>
//           )}

//           {success && (
//             <div
//               role="status"
//               className="mb-5 flex items-start gap-2 rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-600"
//             >
//               <Check size={17} className="mt-0.5 shrink-0" />
//               {success}
//             </div>
//           )}

//           {/* Actions */}
//           <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
//             {!confirming ? (
//               <button
//                 type="button"
//                 onClick={handleInitiateSave}
//                 className="flex items-center justify-center gap-2 rounded-xl bg-[#315443] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#244B3A]"
//               >
//                 <Check size={17} />
//                 Save
//               </button>
//             ) : (
//               <>
//                 <button
//                   type="button"
//                   onClick={handleClearFields}
//                   disabled={saving}
//                   className="flex items-center justify-center gap-2 rounded-xl border theme-border theme-card px-6 py-3.5 text-sm font-semibold theme-text transition hover:bg-[var(--surface-hover)] disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   <X size={17} />
//                   Cancel
//                 </button>

//                 <button
//                   type="submit"
//                   disabled={saving}
//                   className="flex items-center justify-center gap-2 rounded-xl bg-[#315443] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#244B3A] disabled:cursor-not-allowed disabled:opacity-60"
//                 >
//                   {saving ? (
//                     <>
//                       <Loader2 size={17} className="animate-spin" />
//                       Saving...
//                     </>
//                   ) : (
//                     <>
//                       <Check size={17} />
//                       Proceed
//                     </>
//                   )}
//                 </button>
//               </>
//             )}
//           </div>
//         </form>

//         <p className="mt-8 text-center text-xs theme-muted">
//           Your BookNest profile, your reading identity.
//         </p>
//       </div>
//     </main>
//   );
// }