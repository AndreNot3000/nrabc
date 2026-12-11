import * as React from "react";
import { Container } from "@/shared/components/Container";
import { getAnnualGivingStatement } from "@/modules/giving/services/receipt.service";
import { AnnualStatementView } from "@/modules/giving/components/AnnualStatementView";

export const metadata = {
  title: "Annual Giving Tax Statement | Online Giving",
  description: "Generate and download your official annual charitable contribution tax statement.",
};

interface StatementPageProps {
  searchParams: Promise<{
    year?: string;
    email?: string;
  }>;
}

export default async function GivingStatementPage({ searchParams }: StatementPageProps) {
  const resolved = await searchParams;
  const currentYear = new Date().getFullYear();
  const year = resolved.year ? parseInt(resolved.year, 10) : currentYear;
  const email = resolved.email || "donor@nrabc.org";

  const statement = await getAnnualGivingStatement(email, year);

  return (
    <div className="py-16 md:py-24 print:py-0">
      <Container size="wide">
        <AnnualStatementView
          initialStatement={statement}
          availableYears={[currentYear, currentYear - 1, currentYear - 2]}
        />
      </Container>
    </div>
  );
}
