function HeroSection() {
  return (
    <section className="w-full py-8 lg:py-10">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[120px]">
        {/* กล่องแก้วหลัก (Glossy Glass Panel) */}
        <div className="relative overflow-hidden rounded-[32px] lg:rounded-[40px] bg-gradient-to-b from-white/30 via-white/10 to-[#072133]/40 backdrop-blur-xl border border-white/60 shadow-[0_20px_50px_rgba(0,0,0,0.3),inset_0_2px_3px_rgba(255,255,255,0.85),inset_0_-4px_12px_rgba(56,189,248,0.2)] p-6 md:p-10 lg:p-14">
          
          {/* เงาสะท้อนแก้วโค้งด้านบน */}
          <div className="pointer-events-none absolute -top-24 inset-x-10 h-48 rounded-full bg-gradient-to-b from-white/30 to-transparent blur-md" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-10">
            {/* คอลัมน์ซ้าย */}
            <div className="w-full lg:w-1/3 text-center lg:text-right">
              <h1 className="text-[36px] leading-[44px] lg:text-[48px] lg:leading-[56px] font-semibold text-white mb-4 drop-shadow-[0_2px_8px_rgba(0,0,0,0.25)]">
                Stay <br className="hidden lg:block" />
                Informed, <br />
                Stay Inspired
              </h1>
              <p className="text-sm lg:text-base leading-6 font-normal text-white/90 drop-shadow-sm">
                Discover a World of Knowledge at Your Fingertips. Your Daily
                Dose of Inspiration and Information.
              </p>
            </div>

            {/* คอลัมน์กลาง: รูปภาพใส่กรอบแก้ว */}
            <div className="w-full lg:w-1/3 flex justify-center">
              <div className="p-2 rounded-[28px] bg-white/20 border border-white/50 shadow-[0_12px_30px_rgba(0,0,0,0.3),inset_0_1px_2px_rgba(255,255,255,0.8)]">
                <img
                  src="https://cloudinary.com"
                  alt="Thompson P. with a cat"
                  className="w-full h-[400px] lg:h-[480px] object-cover rounded-[22px]"
                />
              </div>
            </div>

            {/* คอลัมน์ขวา */}
            <div className="w-full lg:w-1/3 text-left">
              <p className="text-xs leading-5 font-medium text-[#bae6fd] mb-1">
                -Author
              </p>
              <h2 className="text-2xl leading-8 font-semibold text-white mb-4 drop-shadow-[0_2px_6px_rgba(0,0,0,0.25)]">
                Thompson P.
              </h2>
              <p className="text-sm lg:text-base leading-6 font-normal text-white/90 mb-4">
                I am a pet enthusiast and freelance writer who specializes in
                animal behavior and care. With a deep love for cats, I enjoy
                sharing insights on feline companionship and wellness.
              </p>
              <p className="text-sm lg:text-base leading-6 font-normal text-white/90">
                When I&apos;m not writing, I spends time volunteering at my
                local animal shelter, helping cats find loving homes.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
