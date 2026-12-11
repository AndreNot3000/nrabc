import * as React from "react";
import { Container } from "@/shared/components/Container";
import { ForgotPasswordForm } from "@/modules/auth/components/ForgotPasswordForm";

export const metadata = {
  title: "Reset Password | Member Portal",
  description: "Request a secure password reset link to recover access to your church member profile.",
};

export default function ForgotPasswordPage() {
  return (
    <div className="py-20 md:py-28">
      <Container>
        <ForgotPasswordForm />
      </Container>
    </div>
  );
}
