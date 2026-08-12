"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CountryFlag, type CountryCode } from "./CountryFlag";
import { PlatformIcons } from "./PlatformIcon";

type Review = {
  quote: string;
  name: string;
  country: string;
  countryCode: CountryCode;
  avatar: string;
};

const reviews: Review[] = [
  {
    quote: "Wellonik Design studio is amazing. He went way above and beyond what he needed for my project. I had multiple requests and updates, but he was more than happy to work with me to get exactly what I wanted. He was so polite and very responsive. I am very happy with the result and I would not only recommend him but will work with him again. This was already my second project with them.",
    name: "Theera Josh",
    country: "United States",
    countryCode: "US",
    avatar: "/assets/Theera Josh.jpg",
  },
  {
    quote: "Fantastic experience with Wellonik Design studio! The logo design was perfect, capturing exactly what I wanted. Quick, professional, and highly skilled, highly recommended!",
    name: "Ava Cameron",
    country: "Canada",
    countryCode: "CA",
    avatar: "/assets/Ava.jpg",
  },
  {
    quote: "Great as always, I already completed several orders. Always friendly and happy to do it again!",
    name: "Auerswald",
    country: "Germany",
    countryCode: "DE",
    avatar: "/assets/auerswald.jpg",
  },
  {
    quote: "Work was done very well, I very much appreciated what was done.",
    name: "Jashley",
    country: "Australia",
    countryCode: "AU",
    avatar: "/assets/jashley.jpg",
  },
  {
    quote: "Very professional. Would recommend it 100%.",
    name: "Fredl Kuo",
    country: "United States",
    countryCode: "US",
    avatar: "/assets/fredlkuo_USA.jpg",
  },
  {
    quote: "My experience has been exceptional. Absolutely thrilled with the design. Followed the brief very well, was responsive when I had edits to make and overall created the perfect logo.",
    name: "Nurdit",
    country: "United States",
    countryCode: "US",
    avatar: "/assets/nurdit_USA.png",
  },
  {
    quote: "They are awesome designer buddies. Thanks for giving me fast delivery.",
    name: "Bipin Gajera",
    country: "India",
    countryCode: "IN",
    avatar: "/assets/bipin_gajera.jpg",
  },
  {
    quote: "Amazing person, very helpful and responsive.",
    name: "Minaleji",
    country: "United States",
    countryCode: "US",
    avatar: "/assets/minaleji_USA.jpg",
  },
  {
    quote: "Wellonik Design studio was great to work with and the minor revisions I asked for were promptly delivered without fuss or hassle. Nice design and colors - Very happy with the service and would recommend it to others. I would definitely use it again for future projects.",
    name: "Murray Muzz",
    country: "United Kingdom",
    countryCode: "GB",
    avatar: "/assets/murraymuzz_UK.jpg",
  },
  {
    quote: "Very fast delivery! The design was immediately perfect! Highly recommended!",
    name: "Konsa",
    country: "Germany",
    countryCode: "DE",
    avatar: "/assets/konsa.jpg",
  },
  {
    quote: "Great service. Was happy to accommodate changes as requested. Would recommend 👌 Love how our final company logo came out.",
    name: "Ryan Johnston",
    country: "Australia",
    countryCode: "AU",
    avatar: "/assets/ryanjohnston.jpg",
  },
  {
    quote: "Repeat customer with a great experience. Wellonik Design studio is a creative agency and a very patient team. We had to go through multiple iterations to get to the desired result but he was willing to make the changes all the time.",
    name: "Diljit Singh",
    country: "United States",
    countryCode: "US",
    avatar: "/assets/diljit singh.jpg",
  },
  {
    quote: "He was very patient and worked very diligently to arrive at what I wanted.",
    name: "Satish Kumar",
    country: "India",
    countryCode: "IN",
    avatar: "/assets/satishkumar.jpg",
  },
  {
    quote: "Very happy with the end result. Took my instructions & feedback really well and was never worried about the changes I wanted to make. Great experience thanks.",
    name: "Adrian",
    country: "Australia",
    countryCode: "AU",
    avatar: "/assets/adrian.jpg",
  },
  {
    quote: "It was a pleasure working with Wellonik Design studio. He is the most pleasant and patient professional. Highly recommended.",
    name: "Katie Shindela",
    country: "United States",
    countryCode: "US",
    avatar: "/assets/katieshindela_USA.jpg",
  },
  {
    quote: "Wellonik Design studio was great to deal with. This was my second encounter and will be back again. Thank you for your help!",
    name: "Chrishans Ford",
    country: "Canada",
    countryCode: "CA",
    avatar: "/assets/chrishansford.png",
  },
  {
    quote: "Rápido claro y a tiempo.",
    name: "Felipe Diaz",
    country: "Guatemala",
    countryCode: "GT",
    avatar: "/assets/felipediazgt.jpg",
  },
  {
    quote: "Professional and fast communication, made revisions quickly and gave a variety of options.",
    name: "Matthew Chan",
    country: "United States",
    countryCode: "US",
    avatar: "/assets/matthewchan_USA.jpg",
  },
  {
    quote: "Excellent professional! He even made changes after the completion of the project for completely free! Highly recommend him!",
    name: "Ghof",
    country: "United Kingdom",
    countryCode: "GB",
    avatar: "/assets/ghof_UK.jpg",
  },
  {
    quote: "Amazing work on the logo will come back again.",
    name: "Venerando Cortez",
    country: "Philippines",
    countryCode: "PH",
    avatar: "/assets/venerandocortez.jpg",
  }, 
];

const MOBILE_INITIAL = 6;

function Stars() {
  return (
    <div className="review-stars" aria-label="5 stars rating">
      {[...Array(5)].map((_, i) => (
        <svg key={i} xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 23 22" fill="none">
          <path d="M22.5237 13.4953C22.3405 14.0574 21.8544 14.4661 21.2687 14.5514L15.3357 15.4135L12.6846 20.7703C12.1597 21.8294 10.4247 21.8294 9.8998 20.7703L7.24868 15.4135L1.32977 14.5514C0.745745 14.4661 0.259651 14.056 0.0764127 13.4936C-0.106826 12.933 0.0454362 12.3163 0.469339 11.9033L4.76222 7.71913L3.74952 1.8157C3.65016 1.23334 3.88939 0.643124 4.36762 0.295233C4.84752 -0.0509892 5.48278 -0.0962658 6.00461 0.178711L11.2916 2.9666L16.5941 0.178711C16.8209 0.0590935 17.0694 0 17.3163 0C17.6377 0 17.9592 0.101032 18.2311 0.294992C18.7095 0.644552 18.9485 1.23311 18.8492 1.81547L17.8381 7.71889L22.131 11.9031C22.5549 12.3149 22.7069 12.933 22.5237 13.4953Z" fill="#FFC514" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  const [isMobile, setIsMobile] = useState(false);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const visibleReviews = !isMobile || showAll ? reviews : reviews.slice(0, MOBILE_INITIAL);
  const showToggle = isMobile && reviews.length > MOBILE_INITIAL;

  return (
    <section className="testimonials section-pad">
      <p className="section-label light">06 — Client voices</p>
      <h2>Trusted to make the <em>difference.</em></h2>
      <div className="quote-grid">
        {visibleReviews.map((review) => (
          <figure key={review.name}>
            <div className="top-header">
              <CountryFlag code={review.countryCode} />
              <Stars />
            </div>
            <blockquote>“{review.quote}”</blockquote>
            <div className="bottom-footer">
              <figcaption>
                <Image unoptimized src={review.avatar} width={52} height={52} alt={review.name} />
                <span>
                  <strong>{review.name}</strong>
                  <small>{review.country}</small>
                </span>
              </figcaption>
              <PlatformIcons />
            </div>
          </figure>
        ))}
      </div>
      {showToggle ? (
        <button
          type="button"
          className="button outline load-more-reviews"
          onClick={() => setShowAll((value) => !value)}
          aria-expanded={showAll}
        >
          {showAll ? "Show Less" : "Load More"}
        </button>
      ) : null}
    </section>
  );
}
