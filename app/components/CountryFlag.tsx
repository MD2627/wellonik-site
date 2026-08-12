export type CountryCode = "US" | "CA" | "DE" | "AU" | "IN" | "GB" | "GT" | "PH";

const titles: Record<CountryCode, string> = {
  US: "United States",
  CA: "Canada",
  DE: "Germany",
  AU: "Australia",
  IN: "India",
  GB: "United Kingdom",
  GT: "Guatemala",
  PH: "Philippines",
};

export function CountryFlag({ code }: { code: CountryCode }) {
  return (
    <span className="review-flag" title={titles[code]} aria-label={titles[code]}>
      <svg viewBox="0 0 24 18" role="img" aria-hidden="true">
        {code === "US" && (
          <>
            <rect width="24" height="18" fill="#B22234" />
            <path stroke="#fff" strokeWidth="1.4" d="M0 2.6h24M0 5.2h24M0 7.8h24M0 10.4h24M0 13h24M0 15.6h24" />
            <rect width="10" height="9.6" fill="#3C3B6E" />
          </>
        )}
        {code === "CA" && (
          <>
            <rect width="24" height="18" fill="#fff" />
            <rect width="6" height="18" fill="#FF0000" />
            <rect x="18" width="6" height="18" fill="#FF0000" />
            <path fill="#FF0000" d="M12 3.2l1.1 2.8h2.9l-2.3 1.8.9 2.9L12 9.2l-2.6 1.5.9-2.9-2.3-1.8h2.9L12 3.2z" />
          </>
        )}
        {code === "DE" && (
          <>
            <rect width="24" height="6" fill="#000" />
            <rect y="6" width="24" height="6" fill="#DD0000" />
            <rect y="12" width="24" height="6" fill="#FFCE00" />
          </>
        )}
        {code === "AU" && (
          <>
            <rect width="24" height="18" fill="#012169" />
            <path stroke="#fff" strokeWidth="1.6" d="M0 0l10 7.2M10 0L0 7.2" />
            <path stroke="#E4002B" strokeWidth="0.8" d="M0 0l10 7.2M10 0L0 7.2" />
            <path stroke="#fff" strokeWidth="2.2" d="M5 0v7.2M0 3.6h10" />
            <path stroke="#E4002B" strokeWidth="1.1" d="M5 0v7.2M0 3.6h10" />
            <circle cx="17" cy="11" r="1.1" fill="#fff" />
            <circle cx="14.2" cy="8.8" r="0.7" fill="#fff" />
            <circle cx="19.8" cy="8.8" r="0.7" fill="#fff" />
            <circle cx="14.8" cy="13.5" r="0.7" fill="#fff" />
            <circle cx="19.2" cy="13.5" r="0.7" fill="#fff" />
          </>
        )}
        {code === "IN" && (
          <>
            <rect width="24" height="6" fill="#FF9933" />
            <rect y="6" width="24" height="6" fill="#fff" />
            <rect y="12" width="24" height="6" fill="#138808" />
            <circle cx="12" cy="9" r="2.2" fill="none" stroke="#000080" strokeWidth="0.7" />
            <circle cx="12" cy="9" r="0.45" fill="#000080" />
          </>
        )}
        {code === "GB" && (
          <>
            <rect width="24" height="18" fill="#012169" />
            <path stroke="#fff" strokeWidth="3" d="M0 0l24 18M24 0L0 18" />
            <path stroke="#C8102E" strokeWidth="1.5" d="M0 0l24 18M24 0L0 18" />
            <path stroke="#fff" strokeWidth="5" d="M12 0v18M0 9h24" />
            <path stroke="#C8102E" strokeWidth="3" d="M12 0v18M0 9h24" />
          </>
        )}
        {code === "GT" && (
          <>
            <rect width="8" height="18" fill="#4997D0" />
            <rect x="8" width="8" height="18" fill="#fff" />
            <rect x="16" width="8" height="18" fill="#4997D0" />
            <circle cx="12" cy="9" r="2.2" fill="#6B8E23" />
          </>
        )}
        {code === "PH" && (
          <>
            <path fill="#0038A8" d="M0 0h24v9H0z" />
            <path fill="#CE1126" d="M0 9h24v9H0z" />
            <path fill="#fff" d="M0 0l12 9L0 18z" />
            <circle cx="4.2" cy="9" r="1.5" fill="#FCD116" />
          </>
        )}
      </svg>
    </span>
  );
}
