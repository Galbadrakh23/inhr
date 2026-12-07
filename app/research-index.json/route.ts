import { researchMaterials } from "@/lib/research-materials";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export function GET() {
  const items = researchMaterials.map((material) => ({
    ...material,
    url: new URL(`/research/${material.slug}`, SITE_URL).toString(),
    fileUrl: new URL(material.filePath, SITE_URL).toString(),
  }));

  return Response.json({
    name: "ХНСҮХ-ийн нээлттэй судалгааны сан",
    url: new URL("/research", SITE_URL).toString(),
    total: items.length,
    items,
  });
}
