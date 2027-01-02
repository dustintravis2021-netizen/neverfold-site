import { useState } from "react";
import type { AuditVideo } from "@/lib/nfm/audit-data";

export function AuditVideoCard({ video }: { video: AuditVideo }) {
  const [play, setPlay] = useState(false);

  return (
    <article className="panel">
      <div className="between">
        <span className="badge">Creator’s footage</span>
        <span className="mono muted" style={{ fontSize: 11 }}>
          {video.date}
        </span>
      </div>
      <h3 className="display" style={{ fontSize: 26, margin: "6px 0 4px" }}>
        {video.title}
      </h3>
      <p className="muted" style={{ marginTop: 0 }}>
        {video.channel} · {video.location}
      </p>
      {play ? (
        <iframe
          title={video.title}
          src={`https://www.youtube-nocookie.com/embed/${video.id}`}
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          style={{ width: "100%", aspectRatio: "16 / 9", border: 0, background: "#000" }}
        />
      ) : (
        <button type="button" className="btn btn-sm" onClick={() => setPlay(true)}>
          Load video
        </button>
      )}
      <div className="row" style={{ marginTop: 8 }}>
        <a className="btn btn-sm" href={video.url} target="_blank" rel="noreferrer">
          Watch on YouTube
        </a>
      </div>
    </article>
  );
}
