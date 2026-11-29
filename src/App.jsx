import logo from "./assets/hh..svg";
import menuIcon from "./assets/Vector.svg";
function NavBar() {
  return (
    <nav className="w-full bg-[#F9F8F6] border-b border-[#DAD6D1]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-[120px] h-12 md:h-20 flex items-center justify-between"> 
        <a href="#" className="flex items-center">
          <img
            src={logo}
            alt="hh. logo"
            className="w-[22.67px] h-[11.95px] md:w-[41.56px] md:h-[21.91px]"
          />
        </a>

        <div className="hidden md:flex items-center gap-2">
          <button className="px-10 py-3 rounded-full border border-[#75716B] text-[#26231E] text-base leading-6 font-medium hover:bg-gray-100 transition">
            Log in
          </button>
          <button className="px-10 py-3 rounded-full bg-[#26231E] text-white text-base leading-6 font-medium hover:bg-[#43403B] transition">
            Sign up
          </button>
        </div>

        <button
          aria-label="Open menu"
          className="md:hidden w-6 h-6 flex items-center justify-center"
        >
          <img
            src={menuIcon}
            alt="Menu"
            className="w-[18px] h-[12px]"
          />
        </button>

      </div>
    </nav>
  );
}

function HeroSection() {
  return (
    <section className="w-full bg-[#F9F8F6] py-10 lg:py-[60px]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-[120px]">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-[60px]">
          
            <div className="w-full lg:w-1/3 text-center lg:text-right">
            <h1 className="text-[40px] leading-[48px] lg:text-[52px] lg:leading-[60px] font-semibold text-[#26231E] mb-4 lg:mb-6">
              Stay <br className="hidden lg:block" />
              Informed, <br />
              Stay Inspired
            </h1>
            <p className="text-base leading-6 font-medium text-[#75716B]">
              Discover a World of Knowledge at Your Fingertips. Your Daily Dose
              of Inspiration and Information.
            </p>
          </div>

          <div className="w-full lg:w-1/3 flex justify-center">
            <img
              src="https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg"
              alt="Thompson P. with a cat"
              className="w-full h-[470px] lg:h-[529px] object-cover rounded-2xl"
            />
          </div>

          <div className="w-full lg:w-1/3 text-left">
            <p className="text-xs leading-5 font-medium text-[#75716B] mb-1">
              -Author
            </p>
            <h2 className="text-2xl leading-8 font-semibold text-[#43403B] mb-3">
              Thompson P.
            </h2>
            <p className="text-base leading-6 font-medium text-[#75716B] mb-4">
              I am a pet enthusiast and freelance writer who specializes in
              animal behavior and care. With a deep love for cats, I enjoy
              sharing insights on feline companionship and wellness.
            </p>
            <p className="text-base leading-6 font-medium text-[#75716B]">
              When i&apos;m not writing, I spends time volunteering at my local
              animal shelter, helping cats find loving homes.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#F9F8F6]">
      <NavBar />
      <HeroSection />
    </div>
  );
}

export default App;
