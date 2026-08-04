import ReviewSession from "@/components/ReviewSession";
import { seedItems } from "@/data/seed-items";

export default function ReviewPage() {
  return <ReviewSession items={seedItems} />;
}
