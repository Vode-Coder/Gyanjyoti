import { Breadcrumbs, SectionHeader } from "../components/ui";
import CampusMap from "../components/CampusMap";

export default function CampusMapPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Breadcrumbs items={[{ label: "Campus Map" }]} />
      <SectionHeader eyebrow="Campus Life" title="Interactive Campus Map" description="Search or tap any location to see details." />
      <CampusMap />
    </div>
  );
}
