import Container from "./Container";
import SectionHeading from "./SectionHeading";
import { esteemedCustomers, technologyPartners } from "../data/companyAssociations";

function LogoGrid({
  items,
  folder,
}: {
  items: readonly { name: string; image: string }[];
  folder: "partners" | "customers";
}) {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {items.map((item) => (
        <div
          key={item.image}
          className="flex h-24 items-center justify-center rounded-xl border border-slate-200 bg-white p-3"
        >
          <img
            src={`/images/company-associations/${folder}/${item.image}.png`}
            alt={item.name}
            loading="lazy"
            decoding="async"
            className="max-h-full w-full object-contain"
          />
        </div>
      ))}
    </div>
  );
}

export default function CompanyAssociations() {
  return (
    <section className="bg-slate-50 py-20 md:py-28">
      <Container>
        <SectionHeading
          title="Our Partners & Esteemed Customers"
          description="Strategic alignment with leading OEMs helps us deliver best-fit solutions and services."
          align="center"
        />

        <div className="mt-14">
          <h3 className="mb-6 text-2xl font-semibold text-slate-950">
            Technology Partners
          </h3>
          <LogoGrid items={technologyPartners} folder="partners" />
        </div>

        <div className="mt-16">
          <h3 className="mb-6 text-2xl font-semibold text-slate-950">
            Esteemed Customers
          </h3>
          <p className="mb-6 text-slate-600">
            Trusted by leading names across industry verticals (partial list).
          </p>
          <LogoGrid items={esteemedCustomers} folder="customers" />
        </div>
      </Container>
    </section>
  );
}
