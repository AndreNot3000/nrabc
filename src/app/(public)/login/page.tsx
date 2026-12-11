import * as React from "react";
import { Suspense } from "react";
import { Container } from "@/shared/components/Container";
import { getChurchProfile } from "@/modules/core/services/church-profile.service";
import { LoginForm } from "@/modules/auth/components/LoginForm";

export const metadata = {
  title: "Member & Staff Portal Sign In | New Revelation Assembly",
  description: "Sign in to your member sanctuary dashboard, track tithes, and manage your spiritual household.",
};

export default async function LoginPage() {
  const churchConfig = await getChurchProfile();

  return (
    <div className="py-20 md:py-28">
      <Container>
        <Suspense fallback={<div className="text-center py-12 text-slate-400">Loading sign-in form...</div>}>
          <LoginForm churchName={churchConfig.name} />
        </Suspense>
      </Container>
    </div>
  );
}

