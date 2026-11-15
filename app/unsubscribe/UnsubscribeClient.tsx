"use client";

import { motion } from "framer-motion";

import { UnsubscribeForm } from "@/components/unsubscribe/unsubscribe-form";

// Same hero and form section as app/contact/page.tsx; the info cards and the
// support topics are left out (design: LMS/design/brand-unsubscribe/needaloantoday).
const UnsubscribeClient = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="pt-12 pb-16 md:pt-15 md:pb-25 bg-[hsl(215,28%,12%)] relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="unsubscribe-cross" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M14 6v16M6 14h16" stroke="currentColor" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#unsubscribe-cross)" />
        </svg>
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-[hsl(160,84%,39%)]/8 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-[hsl(160,84%,39%)]/5 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            {/* Badge with corner brackets */}
            <div className="flex justify-center mb-6">
              <div
                className="group inline-block text-sm font-medium text-[hsl(160,84%,35%)] px-4 py-1 rounded-full relative hover:px-6 transition-[padding] duration-500 ease-in-out"
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                <span
                  className="absolute top-0 left-1 w-3 h-3 border-l-2 border-t-2 rounded-tl-sm group-hover:left-0 transition-[left] duration-500 ease-in-out"
                  style={{ borderColor: "hsl(160, 84%, 39%)" }}
                ></span>
                <span
                  className="absolute bottom-0 right-1 w-3 h-3 border-r-2 border-b-2 rounded-br-sm group-hover:right-0 transition-[right] duration-500 ease-in-out"
                  style={{ borderColor: "hsl(160, 84%, 39%)" }}
                ></span>
                <span className="uppercase tracking-wider font-semibold">Unsubscribe</span>
              </div>
            </div>

            <h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mt-3 mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Stop Our <span className="text-[hsl(160,84%,39%)]">Emails</span>
            </h1>
            <p className="text-white/60 text-lg max-w-2xl mx-auto" style={{ fontFamily: "'DM Sans', sans-serif" }}>
              Enter your email and we will stop sending you emails.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 md:py-28 bg-[hsl(210,25%,97%)] relative overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-[0.02]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="unsubscribe-dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="currentColor" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#unsubscribe-dots)" />
        </svg>

        {/* Background Gradient Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-1/4 w-96 h-96 rounded-full bg-[hsl(160,84%,39%)]/6 blur-3xl" />
          <div className="absolute bottom-20 left-1/4 w-80 h-80 rounded-full bg-[hsl(160,84%,39%)]/4 blur-3xl" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <UnsubscribeForm />
        </div>
      </section>
    </div>
  );
};

export default UnsubscribeClient;
