import * as React from "react";
import { Navbar } from "@/shared/components/Navbar";
import { Footer } from "@/shared/components/Footer";
import { getChurchProfile } from "@/modules/core/services/church-profile.service";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const churchProfile = await getChurchProfile();

  return (
    <div className="flex min-h-screen flex-col bg-[#090A0F]">
      <Navbar
        churchName={churchProfile.name}
        motto={churchProfile.motto}
      />
      <main className="flex-1">{children}</main>
      <Footer config={churchProfile} />
    </div>
  );
}
