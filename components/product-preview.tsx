import Image from "next/image";

const screenshots = [
  {
    src: "/screenshots/tour-requests-profile.png",
    alt: "OpenQ profile with scheduling link and tour requests",
  },
  {
    src: "/screenshots/property-requests.png",
    alt: "OpenQ property requests list",
  },
  {
    src: "/screenshots/tour-request-email.png",
    alt: "OpenQ tour request email composer",
  },
  {
    src: "/screenshots/scheduled-tours-friday.png",
    alt: "OpenQ scheduled tour bookings calendar",
  },
  {
    src: "/screenshots/scheduled-tours-saturday.png",
    alt: "OpenQ scheduled tour bookings for Saturday",
  },
  {
    src: "/screenshots/tour-requests-simple.png",
    alt: "OpenQ tour requests dashboard",
  },
];

export function ProductPreview() {
  return (
    <div className="product-preview" aria-label="OpenQ app screenshots">
      <div className="preview-glow" aria-hidden="true" />
      <div className="screenshot-gallery">
        {screenshots.map((screenshot, index) => (
          <figure className="screenshot-card" key={screenshot.src}>
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              width={941}
              height={index === 1 ? 1672 : 2048}
              priority={index < 3}
              sizes="(max-width: 560px) 130px, (max-width: 1180px) 230px, 255px"
            />
          </figure>
        ))}
      </div>
    </div>
  );
}
