"use client";

import { useEffect, useRef } from "react";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";
import ServiceShowcase from "@/components/ServiceShowcase";

export default function LegacyPage({ html, slug }) {
  const rootRef = useRef(null);
  const legacyHtml = html
    .replace(/id="navbar"/g, 'data-legacy-id="navbar"')
    .replace(/id="mobile-menu"/g, 'data-legacy-id="mobile-menu"');
  const homeServicesMarker = "<!-- Consulting Deep-Dive";
  const shouldReplaceHomeServices = slug === "home" && legacyHtml.includes(homeServicesMarker);
  const [homeBeforeServices, homeAfterServices] = shouldReplaceHomeServices
    ? splitHomeServices(legacyHtml, homeServicesMarker)
    : [legacyHtml, ""];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    let slideIndex = 0;

    const scopedRoot = (element) => element?.closest(".legacy-page") || root;

    window.openServicesTab = (evt, tabName) => {
      const scope = scopedRoot(evt?.currentTarget);
      scope.querySelectorAll(".service-tab").forEach((tab) => tab.classList.remove("active"));
      scope.querySelectorAll(".tab-btn").forEach((button) => {
        button.classList.remove("text-brand-dark", "bg-brand-yellow", "shadow-lg");
        button.classList.add("text-gray-300", "bg-white/5");
      });

      scope.querySelector(`#${CSS.escape(tabName)}`)?.classList.add("active");
      evt?.currentTarget?.classList.add("text-brand-dark", "bg-brand-yellow", "shadow-lg");
      evt?.currentTarget?.classList.remove("text-gray-300", "bg-white/5");
    };

    window.openTab = (evt, tabName) => {
      const scope = scopedRoot(evt?.currentTarget);
      scope.querySelectorAll(".app-tab").forEach((tab) => tab.classList.remove("active"));
      scope.querySelectorAll(".app-tab-btn").forEach((button) => {
        button.classList.remove("text-brand-dark", "bg-brand-yellow", "shadow-lg", "border-transparent");
        button.classList.add("text-gray-600", "bg-gray-100", "border-gray-200");
      });

      scope.querySelector(`#${CSS.escape(tabName)}`)?.classList.add("active");
      evt?.currentTarget?.classList.add("text-brand-dark", "bg-brand-yellow", "shadow-lg", "border-transparent");
      evt?.currentTarget?.classList.remove("text-gray-600", "bg-gray-100", "border-gray-200");
    };

    window.toggleAccordion = (element, imageUrl) => {
      const scope = scopedRoot(element);
      scope.querySelectorAll(".accordion-item").forEach((item) => {
        if (item !== element) item.classList.remove("active");
      });
      element?.classList.toggle("active");

      if (imageUrl) {
        const image = scope.querySelector("#consulting-img");
        if (image) {
          image.style.opacity = 0;
          window.setTimeout(() => {
            image.src = imageUrl;
            image.style.opacity = 1;
          }, 300);
        }
      }
    };

    window.moveSlider = (direction) => {
      const track = root.querySelector("#webinar-track");
      if (!track) return;

      const totalSlides = track.children.length;
      const visibleSlides = window.innerWidth >= 768 ? 2 : 1;
      const maxIndex = Math.max(totalSlides - visibleSlides, 0);

      slideIndex += Number(direction);
      if (slideIndex < 0) slideIndex = 0;
      if (slideIndex > maxIndex) slideIndex = maxIndex;

      const percentage = slideIndex * (100 / visibleSlides);
      track.style.transform = `translateX(-${percentage}%)`;
    };

    return () => {
      delete window.openServicesTab;
      delete window.openTab;
      delete window.toggleAccordion;
      delete window.moveSlider;
    };
  }, [html]);

  return (
    <div ref={rootRef} className={`legacy-page legacy-${slug}`}>
      <SiteNav />
      {shouldReplaceHomeServices ? (
        <>
          <div
            className="legacy-content"
            dangerouslySetInnerHTML={{ __html: homeBeforeServices }}
          />
          <ServiceShowcase />
          <div
            className="legacy-content"
            dangerouslySetInnerHTML={{ __html: homeAfterServices }}
          />
        </>
      ) : (
        <div
          className="legacy-content"
          dangerouslySetInnerHTML={{ __html: legacyHtml }}
        />
      )}
      <SiteFooter />
    </div>
  );
}

function splitHomeServices(html, nextMarker) {
  const [beforeConsulting, ...afterParts] = html.split(nextMarker);
  const beforeServices = beforeConsulting.replace(/<!-- Services Section[\s\S]*$/i, "");
  return [beforeServices, `${nextMarker}${afterParts.join(nextMarker)}`];
}
