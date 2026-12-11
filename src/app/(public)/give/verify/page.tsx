import * as React from "react";
import { Container } from "@/shared/components/Container";
import { GivingVerificationView } from "@/modules/giving/components/GivingVerificationView";

export const metadata = {
  title: "Payment Verification & Receipt | Online Giving",
  description: "Verifying your donation transaction status with Paystack payment gateway.",
};

interface VerifyPageProps {
  searchParams: Promise<{
    reference?: string;
    trxref?: string;
    simulation?: string;
  }>;
}

export default async function GiveVerifyPage({ searchParams }: VerifyPageProps) {
  const resolved = await searchParams;
  const reference = resolved.reference || resolved.trxref;
  const isSimulation = resolved.simulation === "true";

  return (
    <div className="py-20 md:py-28">
      <Container>
        <GivingVerificationView
          reference={reference}
          simulation={isSimulation}
        />
      </Container>
    </div>
  );
}
