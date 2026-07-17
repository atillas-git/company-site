import { Link } from "react-router";

import { getCompanyName } from "~/lib/company";
import { products } from "~/lib/products";

export function SiteFooter() {
  const companyName = getCompanyName();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/80 bg-[linear-gradient(180deg,#f7fafc_0%,#eef4f8_100%)]">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-heading text-xl font-semibold tracking-tight">
            {companyName}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            AI tools, open source software, and security products for
            developers.
          </p>
        </div>

        <div>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Products
          </p>
          <ul className="mt-3 space-y-2">
            {products.map((product) => (
              <li key={product.slug}>
                <Link
                  to={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-foreground/80 transition-colors hover:text-primary"
                >
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Company
          </p>
          <ul className="mt-3 space-y-2">
            <li>
              <Link
                to="/contact"
                className="text-sm text-foreground/80 transition-colors hover:text-primary"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="mx-auto flex w-full max-w-6xl px-4 py-5 sm:px-6">
          <p className="text-xs text-muted-foreground">
            © {year} {companyName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
