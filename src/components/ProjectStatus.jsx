import { useEffect, useState } from "react";

export default function ProjectStatus({ href }) {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 8000);

    fetch(href, { method: "HEAD", signal: controller.signal })
      .then((response) => setStatus(response.ok ? "live" : "down"))
      .catch(() => setStatus("down"))
      .finally(() => window.clearTimeout(timeout));

    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [href]);

  if (status === "loading") {
    return <span className="status-skeleton" aria-label="Checking link status" />;
  }
  return (
    <span className={`status-badge status-${status}`}>
      <span className="status-dot" aria-hidden="true" />
      {status === "live" ? "Live" : "Down"}
    </span>
  );
}
