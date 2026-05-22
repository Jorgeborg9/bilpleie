import ibsenBilpleie from "./ibsenBilpleie";
import jbBilpleieConfig from "./jbBilpleie";
import { withBilpleieDefaultImages } from "./bilpleieImageDefaults";
import carClinicBergen from "./car-clinic-bergen";
import unikBilpleie from "./unik-bilpleie";
import lojalBilpleie from "./lojal-bilpleie";
import askoyDetailingCenter from "./askoy-detailing-center";

const jbBilpleie = withBilpleieDefaultImages(jbBilpleieConfig);
// Register each new demo here after creating its business data file.
// Example:
// import acmeBilpleie from "./acmeBilpleie";
// const businesses = [jbBilpleie, withBilpleieDefaultImages(ibsenBilpleie), withBilpleieDefaultImages(acmeBilpleie)];
const businesses = [jbBilpleie, withBilpleieDefaultImages(ibsenBilpleie), withBilpleieDefaultImages(carClinicBergen), withBilpleieDefaultImages(unikBilpleie), withBilpleieDefaultImages(lojalBilpleie), withBilpleieDefaultImages(askoyDetailingCenter)];

function normalizePath(pathname) {
  if (!pathname) {
    return "/";
  }

  const trimmed = pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
  return trimmed || "/";
}

export function getBusinessByPath(pathname) {
  const normalizedPath = normalizePath(pathname);

  return businesses.find((business) => {
    const paths = [business.path, ...(business.aliases ?? [])].map(normalizePath);
    return paths.includes(normalizedPath);
  });
}

export { businesses, jbBilpleie };
