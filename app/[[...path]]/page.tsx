import Storefront from "../../components/storefront";
import { notFound } from "next/navigation";
import WidgetDemo from "../../components/widget-demo";
import Portal from "../../components/portal";
import StitchPage from "../../components/stitch-page";
import Studio from "../../components/studio";

const screens = [
  "home",
  "upload",
  "collections",
  "studio",
  "product",
  "generation",
  "result",
  "compare",
  "wardrobe",
  "stylist",
] as const;
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ path?: string[] }>;
  searchParams: Promise<{ product?: string }>;
}) {
  const { path = [] } = await params;
  const [route = "home", brand] = path;
  if (
    path.length === 1 &&
    (route === "widget-demo" || route === "widget-demo.html")
  )
    return <WidgetDemo />;
  const screen = screens.find((s) => s === route);
  if (path.length < 2 && screen)
    return <StitchPage screen={screen} handle={(await searchParams).product} />;
  if (
    path.length === 1 &&
    ["login", "register", "admin", "dashboard"].includes(route)
  )
    return (
      <div className="legacy">
        <Portal route={route} />
      </div>
    );
  if (
    path.length === 2 &&
    (/^[a-z0-9-]+$/.test(brand) ||
      (route === "embed" && /^[a-z0-9-]+[.]myshopify[.]com$/.test(brand)))
  ) {
    const handle = (await searchParams).product;
    if (
      route === "studio" ||
      route === "home" ||
      route === "compare" ||
      route === "wardrobe" ||
      route === "collections" ||
      route === "product"
    )
      return (
        <StitchPage
          key={brand + handle}
          screen={route}
          brand={brand}
          handle={handle}
        />
      );
    if (route === "embed")
      return (
        <Storefront
          key={brand + "-" + handle + "-" + route}
          slug={brand}
          handle={handle}
          studio={true}
          embedded={route === "embed"}
        />
      );
    if (route === "manual")
      return (
        <div className="legacy">
          <Studio brand={brand} embedded={false} handle={handle} />
        </div>
      );
  }
  notFound();
}
