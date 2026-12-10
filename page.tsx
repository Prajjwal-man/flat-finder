import MapBox from "@/components/MapBox";
import { getListing } from "@/lib/listings";
import { Params } from "next/dist/shared/lib/router/utils/route-matcher";
import dynamic from "next/dynamic";

// TODO (Task 4c): pre-build one page for every listing.

export default function FlatPage({ params }: { params: { id: string } }) {
  const listing = getListing(params.id);
  if (!listing) {
    return <h1>Flat not found</h1>;
  }
  return (
    <div>
      <h1>{listing.title}</h1>
      <p className="meta">{listing.area} · {listing.type} · Rs {listing.rent} a month</p>
      <p>{listing.description}</p>
      <MapBox area={listing.area} />
    </div>
  );
}

  export function generateStaticParams(id: Params) {
  return [];
}

export const dynamic = "force-dynamic";