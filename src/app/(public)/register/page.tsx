import * as React from "react";
import { Container } from "@/shared/components/Container";
import { getChurchProfile } from "@/modules/core/services/church-profile.service";
import { RegisterForm } from "@/modules/auth/components/RegisterForm";

export const metadata = {
  title: "Join the Family | New Member Registration",
  description: "Register for your verified church membership profile to connect with ministries, events, and household care.",
};

export default async function RegisterPage() {
  const churchConfig = await getChurchProfile();

  return (
    <div className="py-20 md:py-28">
      <Container>
        <RegisterForm churchName={churchConfig.name} />
      </Container>
    </div>
  );
}
