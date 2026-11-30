
import { useEffect, useState } from "react";

export default function useActiveSection(
  sectionIds: string[],
  rootMargin = "-20% 0px -60% 0px"
): string {
  const [activeSection, setActiveSection] = useState(
    sectionIds[0] ?? ""
  );

  useEffect(() => {
    if (sectionIds.length === 0) {
      return;
    }

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleSections.length > 0) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        rootMargin,
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, [sectionIds, rootMargin]);

  return sectionIds.includes(activeSection)
    ? activeSection
    : sectionIds[0] ?? "";
}
