import { notFound } from "next/navigation";
import { DestinationDetail } from "@/components/DestinationDetail";
import { destinations } from "@/lib/data";

export function generateStaticParams() {
  return destinations.map((destination) => ({ slug: destination.slug }));
}

export default function DestinationPage({ params }: { params: { slug: string } }) {
  const destination = destinations.find((item) => item.slug === params.slug);
  if (!destination) notFound();
  return <DestinationDetail destination={destination} />;
}
