"use client";

import { useId, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { PACKAGE_SELECT_EVENT, packageCategories } from "@/data/packages";

function VehicleIllustration({
  coverage,
  service,
}: {
  coverage: "front" | "extended" | "full" | "accent" | "partial";
  service: "ppf" | "wrap";
}) {
  const clipId = `car-body-${useId().replace(/:/g, "")}`;
  const ppfDescriptions = {
    front: "Dasselbe Musterfahrzeug mit hervorgehobenem Frontschutz",
    extended: "Dasselbe Musterfahrzeug mit hervorgehobenem Frontschutz und zusätzlichen Bereichen",
    full: "Dasselbe Musterfahrzeug mit hervorgehobenem Rundumschutz",
  };
  const wrapDescriptions = {
    accent: "Dasselbe Musterfahrzeug mit einer hervorgehobenen Akzentfläche an der Seite",
    partial: "Dasselbe Musterfahrzeug mit hervorgehobenen Bereichen für eine Teilfolierung",
    full: "Dasselbe Musterfahrzeug mit hervorgehobener Komplettfolierung",
  };
  const description = service === "ppf"
    ? ppfDescriptions[coverage as keyof typeof ppfDescriptions]
    : wrapDescriptions[coverage as keyof typeof wrapDescriptions];

  return (
    <div className="ppf-visual">
      <p className="ppf-visual-note">
        {service === "ppf" ? "SCHEMATISCHE MUSTERDARSTELLUNG" : "FOLIEN-MUSTER AM SELBEN FAHRZEUG"}
      </p>
      <svg
        className="ppf-illustration"
        viewBox="0 0 600 230"
        role="img"
        aria-label={description}
      >
        <defs>
          <clipPath id={clipId}>
            <path d="M34 157Q45 146 69 140L178 130 226 98Q250 76 283 72L333 71Q367 72 390 99L416 125 502 132Q526 135 539 149L535 160Q530 169 510 171H80Q51 169 34 157Z" />
          </clipPath>
        </defs>
        <ellipse cx="300" cy="193" rx="247" ry="12" fill="#080a0b" opacity=".8" />
        <path
          d="M34 157Q45 146 69 140L178 130 226 98Q250 76 283 72L333 71Q367 72 390 99L416 125 502 132Q526 135 539 149L535 160Q530 169 510 171H80Q51 169 34 157Z"
          fill="#c8cbca"
          stroke="#f1f1ed"
          strokeWidth="2"
        />
        <g clipPath={`url(#${clipId})`}>
          {coverage === "full" ? (
            <path d="M45 52H540V176H45Z" fill="var(--accent)" />
          ) : service === "ppf" && coverage === "front" ? (
            <path
              d="M28 119H226L199 151 190 174H28Z"
              fill="var(--accent)"
            />
          ) : service === "ppf" ? (
            <path
              d="M28 119H226L199 151 190 174H28Z"
              fill="var(--accent)"
            />
          ) : coverage === "accent" ? (
            <path d="M286 119h123l12 31H286Z" fill="var(--accent)" />
          ) : (
            <>
              <path d="m31 140 147-10 48-32 31 34-18 39H48Z" fill="var(--accent)" />
              <path d="M286 119h123l12 31H286Z" fill="var(--accent)" />
            </>
          )}
          {coverage === "extended" && (
            <path d="M202 148 510 147 526 161 511 174H194Z" fill="var(--accent)" />
          )}
        </g>
        <path
          d="m190 128 43-29q20-20 51-22l12 1 4 50Zm117-50 24 1q30 2 49 27l16 22H307Z"
          fill="#202629"
          stroke="#687174"
          strokeWidth="2"
        />
        <path d="m305 78 2 50" stroke="#687174" strokeWidth="2" />
        <path
          d="m45 151 24-11 109-10 54-32q20-20 51-22l24 1q30 2 49 27l26 21 120 12m-450 30h468"
          fill="none"
          stroke="#454a4b"
          strokeWidth="2"
        />
        <path d="m39 151 28-3m451-10 16 8" stroke="#f5f5ee" strokeWidth="5" strokeLinecap="round" />
        <path d="m46 158 16 1m465 2 10-2" stroke="#171a1b" strokeWidth="5" strokeLinecap="round" />
        {[151, 458].map((x) => (
          <g key={x}>
            <circle cx={x} cy="165" r="34" fill="#111416" stroke="#555b5d" strokeWidth="4" />
            <circle cx={x} cy="165" r="21" fill="#858b8c" stroke="#d3d5d3" strokeWidth="3" />
            <circle cx={x} cy="165" r="5" fill="#343a3b" />
            <path d={`M${x} 146v38m-19-19h38m-32-13 26 26m0-26-26 26`} stroke="#555b5d" strokeWidth="2" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function PricingTabs() {
  const [activeId, setActiveId] = useState(packageCategories[0].id);
  const active = packageCategories.find((category) => category.id === activeId) ?? packageCategories[0];

  // Sagt dem Kontaktformular, welches Paket gewählt wurde
  function selectPackage(packageName: string) {
    window.dispatchEvent(
      new CustomEvent(PACKAGE_SELECT_EVENT, { detail: `${active.label} – ${packageName}` }),
    );
  }

  return (
    <>
      <div className="pricing-tabs" role="tablist" aria-label="Paket-Kategorien">
        {packageCategories.map((category) => (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={category.id === active.id}
            className={`pricing-tab ${category.id === active.id ? "pricing-tab-active" : ""}`}
            onClick={() => setActiveId(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>
      <div className="pricing-grid" role="tabpanel">
        {active.packages.map((plan, index) => (
          <Reveal key={`${active.id}-${plan.name}`} delay={index * 90}>
            <article className={`price-card ${plan.featured ? "price-featured" : ""} ${plan.coverage || plan.wrapCoverage ? "price-card-ppf" : ""}`}>
              {(plan.coverage || plan.wrapCoverage) && (
                <div className="price-step">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {active.id === "folierung"
                    ? ["AKZENT", "TEIL", "KOMPLETT"][index]
                    : ["FRONT", "ERWEITERT", "RUNDUM"][index]}
                </div>
              )}
              <div className="price-label">{plan.featured ? "BELIEBT" : "BEISPIELPREIS"}</div>
              {plan.coverage && <VehicleIllustration coverage={plan.coverage} service="ppf" />}
              {plan.wrapCoverage && <VehicleIllustration coverage={plan.wrapCoverage} service="wrap" />}
              <p className="price-name">{plan.name}</p>
              <p className="price-detail">{plan.detail}</p>
              <p className="price-amount">{plan.price}<span> / Beispiel</span></p>
              <ul className={plan.coverage || plan.wrapCoverage ? "price-coverage-list" : undefined}>
                {plan.items.map((item) => (
                  <li key={item}>
                    {plan.coverage || plan.wrapCoverage ? item : <><Check size={15} />{item}</>}
                  </li>
                ))}
              </ul>
              <a
                className={`button ${plan.featured ? "button-primary" : "button-outline"}`}
                href="#kontakt"
                onClick={() => selectPackage(plan.name)}
              >
                Paket anfragen <ArrowRight size={16} />
              </a>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  );
}
