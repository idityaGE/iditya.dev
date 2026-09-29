import { Footer } from "@/components/layout/footer";
import React from "react";
import { BorderContainer } from "@/components/layout/border-container";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="px-3 pb-4 sm:px-6 sm:pb-8">
      <BorderContainer>
        <div className="mx-auto flex min-h-screen max-w-3xl flex-col items-start">
          <main className="w-full flex-grow">{children}</main>
          <Footer />
        </div>
      </BorderContainer>
    </div>
  );
};

export default Layout;
