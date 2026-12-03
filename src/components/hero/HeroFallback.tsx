export function HeroFallback() {
  return (
    <div
      aria-hidden="true"
      className="h-full w-full"
      style={{
        background: `
          radial-gradient(54rem 34rem at 76% 36%, rgba(124, 58, 237, 0.28), transparent 65%),
          radial-gradient(46rem 30rem at 90% 80%, rgba(79, 70, 229, 0.34), transparent 65%),
          radial-gradient(40rem 26rem at 35% 18%, rgba(196, 181, 253, 0.28), transparent 65%),
          linear-gradient(135deg, #fbfaff 0%, #ede9fe 52%, #ddd6fe 100%)
        `,
      }}
    />
  );
}
