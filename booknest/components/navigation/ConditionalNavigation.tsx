// "use client";

// import { usePathname } from "next/navigation";
// import DesktopNavigation from "./DesktopNavigation";
// import MobileNavigation from "./MobileNavigation";


// export default function ConditionalNavigation() {
//   const pathname = usePathname();

//   // Hide the main navigation while reading a book
//   if (pathname.startsWith("/read/")) {
//     return null;
//   }

//   return (
//     <>
//       <DesktopNavigation />
//       <MobileNavigation />
//     </>
//   );
// }



"use client";

import { usePathname } from "next/navigation";
import DesktopNavigation from "./DesktopNavigation";
import MobileNavigation from "./MobileNavigation";
import { Suspense } from "react";

 function ConditionalNavigationContent() {
  const pathname = usePathname();

    const authPages = [
    "/login",
    "/admin/login",
    "/register",
    "/forgot-password",
    "/reset-password",
  ];

  if (authPages.includes(pathname)) {
    return null;
  }


  // Hide the main navigation while reading a book
  if (pathname.startsWith("/read/")) {
    return null;
  }

  return (
    <>
      <DesktopNavigation />
      <MobileNavigation />
    </>
  );
}
 export default function ConditionalNavigation() {
  return (
    <Suspense fallback={null}>
      <ConditionalNavigationContent />
    </Suspense>
  );
}











// "use client";

// import { Suspense } from "react";
// import { usePathname } from "next/navigation";

// // Keep your existing navigation component here
// function ConditionalNavigationContent() {
//   const pathname = usePathname();

//   // Hide navigation while reading a book
//   if (pathname.startsWith("/read/")) {
//     return null;
//   }

//   return (
//     <>
//       {/* Keep your existing navigation JSX here */}
//     </>
//   );
// }

// export default function ConditionalNavigation() {
//   return (
//     <Suspense fallback={null}>
//       <ConditionalNavigationContent />
//     </Suspense>
//   );
// }


