interface Blob {
  size: string;
  top: string;
  left?: string;
  right?: string;
  color: string;
  duration: string;
  delay: string;
}

// Decorative gradient blobs spread down the page so every section's glass
// has color behind it to refract. Negative delays desynchronize the drift.
const blobs: Blob[] = [
  { size: 'max(55vw, 420px)', top: '0%', left: '-15%', color: 'rgba(232, 112, 42, 0.28)', duration: '26s', delay: '0s' },
  { size: 'max(45vw, 360px)', top: '10%', right: '-12%', color: 'rgba(88, 86, 214, 0.24)', duration: '32s', delay: '-8s' },
  { size: 'max(50vw, 400px)', top: '30%', left: '-10%', color: 'rgba(175, 82, 222, 0.2)', duration: '30s', delay: '-15s' },
  { size: 'max(45vw, 360px)', top: '50%', right: '-14%', color: 'rgba(232, 112, 42, 0.22)', duration: '28s', delay: '-5s' },
  { size: 'max(50vw, 400px)', top: '70%', left: '-12%', color: 'rgba(88, 86, 214, 0.22)', duration: '34s', delay: '-12s' },
  { size: 'max(45vw, 360px)', top: '90%', right: '-10%', color: 'rgba(232, 112, 42, 0.24)', duration: '30s', delay: '-20s' },
];

export default function AuroraBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {blobs.map((blob, index) => (
        <div
          key={index}
          className="aurora-blob"
          style={{
            width: blob.size,
            height: blob.size,
            top: blob.top,
            left: blob.left,
            right: blob.right,
            background: `radial-gradient(circle at center, ${blob.color}, transparent 65%)`,
            animation: `auroraDrift ${blob.duration} ease-in-out ${blob.delay} infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}
