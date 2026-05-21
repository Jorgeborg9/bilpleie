import { useEffect } from "react";
import AdminPage from "./components/AdminPage";
import BusinessPage from "./components/BusinessPage";
import { businesses, getBusinessByPath, jbBilpleie } from "./data/businesses";

function normalizePath(pathname) {
  if (!pathname) {
    return "/";
  }

  return pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
}

function NotFound() {
  return (
    <main className="shell flex min-h-screen items-center justify-center py-16">
      <div className="panel max-w-2xl p-8 text-center sm:p-12">
        <span className="section-kicker">Fant ikke demo</span>
        <h1 className="font-[var(--font-display)] text-4xl font-bold text-[var(--color-copy)]">Denne bilpleie-ruten finnes ikke</h1>
        <p className="mt-4 text-base leading-7 text-[var(--color-copy-muted)]">
          Tilgjengelige demoer:
        </p>
        <div className="mt-8 flex flex-col items-center gap-3">
          {businesses.map((business) => (
            <a key={business.slug} href={business.path} className="btn-secondary">
              {business.business.name}
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}

export default function App() {
  const pathname = normalizePath(window.location.pathname);
  const isAdminRoute = pathname === "/admin" || pathname === "/demo-manager";
  const business = isAdminRoute ? null : getBusinessByPath(pathname);

  useEffect(() => {
    if (isAdminRoute) {
      document.title = "Demo manager | Bilpleie";
    } else {
      const activeBusiness = business ?? jbBilpleie;
      document.title = activeBusiness.seo.title;
    }

    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.setAttribute("name", "description");
      document.head.appendChild(description);
    }

    description.setAttribute(
      "content",
      isAdminRoute
        ? "Intern demo manager for bilpleie templates."
        : (business ?? jbBilpleie).seo.description,
    );
  }, [business, isAdminRoute]);

  if (isAdminRoute) {
    return <AdminPage businesses={businesses} />;
  }

  if (!business) {
    return <NotFound />;
  }

  return <BusinessPage business={business} />;
}
