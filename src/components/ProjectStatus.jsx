import { useEffect, useState } from "react";

export default function ProjectStatus({ href, onStatusChange }) {
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const controller = new AbortController();
    let disposed = false;
    const timeout = window.setTimeout(() => controller.abort(), 8000);

    async function checkStatus() {
      try {
        let response = await fetch(href, { method: "HEAD", signal: controller.signal });
        if (response.status === 405 || response.status === 501) {
          response = await fetch(href, { signal: controller.signal });
        }
        const nextStatus = response.ok ? "live" : "down";
        setStatus(nextStatus);
        onStatusChange?.(nextStatus);
      } catch {
        if (!disposed) {
          setStatus("down");
          onStatusChange?.("down");
        }
      } finally {
        window.clearTimeout(timeout);
      }
    }

    checkStatus();

    return () => {
      disposed = true;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [href, onStatusChange]);

  if (status === "loading") {
    return <span className="status-skeleton" role="status">Checking...</span>;
  }
  return (
    <span className={`status-badge status-${status}`} role="status">
      <span className="status-dot" aria-hidden="true" />
      {status === "live" ? "Live" : "Down"}
    </span>
  );
}
