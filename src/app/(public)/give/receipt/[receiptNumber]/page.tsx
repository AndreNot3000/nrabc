import * as React from "react";
import { notFound } from "next/navigation";
import { Container } from "@/shared/components/Container";
import { getReceiptByNumber } from "@/modules/giving/services/receipt.service";
import { OfficialReceiptView } from "@/modules/giving/components/OfficialReceiptView";

interface ReceiptPageProps {
  params: Promise<{
    receiptNumber: string;
  }>;
}

export async function generateMetadata({ params }: ReceiptPageProps) {
  const { receiptNumber } = await params;
  return {
    title: `Official Tax Receipt #${receiptNumber} | Online Giving`,
    description: `Official digital charitable tax receipt #${receiptNumber} from New Revelation Assembly.`,
  };
}

export default async function ReceiptDetailPage({ params }: ReceiptPageProps) {
  const { receiptNumber } = await params;
  const receipt = await getReceiptByNumber(receiptNumber);

  if (!receipt) {
    notFound();
  }

  return (
    <div className="py-16 md:py-24 print:py-0">
      <Container>
        <OfficialReceiptView receipt={receipt} />
      </Container>
    </div>
  );
}
