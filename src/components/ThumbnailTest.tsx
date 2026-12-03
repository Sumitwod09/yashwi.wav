interface ThumbnailTestProps {
  coverSrc: string;
  title: string;
}

export function ThumbnailTest({ coverSrc, title }: ThumbnailTestProps) {
  return (
    <div style={{ marginTop: 24 }}>
      <div className="font-mono" style={{ color: "var(--text-secondary)", marginBottom: 12 }}>
        THUMBNAIL TEST / STREAMING QUEUE CHECK
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "flex-end",
          gap: 20,
        }}
      >
        <div>
          <img
            src={coverSrc}
            alt={`${title} at master scale`}
            width={180}
            height={180}
            style={{
              width: 180,
              height: 180,
              display: "block",
              border: "1px solid var(--border-hairline)",
            }}
          />
          <div className="font-mono" style={{ color: "var(--text-secondary)", marginTop: 6 }}>
            3000 PX / MASTER
          </div>
        </div>

        <div>
          <img
            src={coverSrc}
            alt={`${title} at 300 px feed scale`}
            width={112}
            height={112}
            style={{
              width: 112,
              height: 112,
              display: "block",
              border: "1px solid var(--border-hairline)",
            }}
          />
          <div className="font-mono" style={{ color: "var(--text-secondary)", marginTop: 6 }}>
            300 PX / FEED
          </div>
        </div>

        <div>
          <img
            src={coverSrc}
            alt={`${title} at 64 px streaming queue scale`}
            width={64}
            height={64}
            style={{
              width: 64,
              height: 64,
              display: "block",
              border: "1px solid var(--border-hairline)",
            }}
          />
          <div className="font-mono" style={{ color: "var(--text-secondary)", marginTop: 6 }}>
            64 PX / QUEUE
          </div>
        </div>
      </div>
    </div>
  );
}
