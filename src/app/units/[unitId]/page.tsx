import { notFound } from "next/navigation";
import { units } from "@/data/units";
import UnitSession from "@/components/UnitSession";

export function generateStaticParams() {
  return units.map((unit) => ({ unitId: unit.id }));
}

export default async function UnitPage({
  params,
}: {
  params: Promise<{ unitId: string }>;
}) {
  const { unitId } = await params;
  const unit = units.find((candidate) => candidate.id === unitId);

  if (unit === undefined) notFound();

  return <UnitSession key={unit.id} unit={unit} />;
}
