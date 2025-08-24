export default function Footer() {
  return (
    <footer className="mt-10 relative overflow-hidden py-6 text-center bg-gradient-to-r from-black via-red-950 to-black">
      <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_20%_30%,rgba(239,68,68,0.5),transparent_60%)]" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_80%_70%,rgba(190,18,60,0.45),transparent_60%)]" />
      <p className="relative z-10 font-medium tracking-wide bg-clip-text text-transparent bg-gradient-to-r from-red-200 via-red-400 to-red-300 drop-shadow-[0_2px_6px_rgba(255,0,0,0.25)]">
        © 2025 MovieHype. All rights reserved.
      </p>
    </footer>
  );
}