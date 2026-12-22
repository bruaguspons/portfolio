"use client";

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AOSProvider({
  children,
}: {
  children: React.ReactNode;
}): React.ReactNode {
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 800,
      disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      easing: "ease-out-cubic",
    });
  }, []);

  return <>{children}</>;
}
