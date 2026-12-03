import React from "react";
import "./globals.css";

import { Metadata } from "next";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Media Library",
  description: "A media library for managing and organizing your media files.",
};

function layout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

export default layout;
