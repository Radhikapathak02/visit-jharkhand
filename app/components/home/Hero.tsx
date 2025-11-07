export default function Hero({ children }: { children?: React.ReactNode }) {
  return (
    <section className="hero relative w-full h-screen overflow-hidden">

      {/* ✅ Navbar inside hero */}
      <div className="absolute top-0 left-0 w-full z-20">
        {children}
      </div>

      {/* ✅ Background Video */}
      <video
        className="hero-video absolute inset-0 w-full h-full object-cover"
        autoPlay
        loop
        muted
        playsInline
      >
        <source
          src="https://assets.mixkit.co/active_storage/video_items/100408/1724196459/100408-video-720.mp4"
          type="video/mp4"
        />
      </video>

      {/* ✅ Dark Overlay */}
      <div className="video-overlay absolute inset-0 bg-black/40"></div>

      {/* ✅ Hero Text */}
      <div className="hero-text absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <h1 className="hero-text1 text-3xl md:text-5xl font-bold text-white tracking-wide">
          Visit Jharkhand –
        </h1>
        <h2 className="hero-text2 text-xl md:text-4xl font-semibold text-gray-200 mt-3">
          The Nature's Hidden Jewel
        </h2>
      </div>

    </section>
  );
}
