"use client";

import { useEffect, useState } from "react";

export function Copyright({ initialYear }: { initialYear: number }) {
  const [year, setYear] = useState(initialYear);
  useEffect(() => {
    const updateYear = () => setYear(new Date().getFullYear());
    updateYear();
    const timer = window.setInterval(updateYear, 60 * 60 * 1000);
    return () => window.clearInterval(timer);
  }, []);
  return <span className="reference-copyright">© {year} CRX Digital Solutions</span>;
}
