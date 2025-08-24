import heroImg from '../assets/hero.png'
const Hero=()=>{
    return (
        <section className="relative bg-red-900 text-white py-20 px-10 text-center ">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{backgroundImage:`url(${heroImg})`}}></div>
   
        <div>
           <div className="relative z-10">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-red-200 via-red-400 to-red-600 animate-[fadeSlide_1.2s_ease-out] drop-shadow-[0_4px_10px_rgba(255,0,0,0.25)]">
          Discover Your Next Favorite Movie
        </h2>
        <p className="text-lg md:text-xl max-w-2xl mx-auto bg-clip-text text-transparent bg-gradient-to-r from-red-300/80 via-rose-200 to-pink-300 animate-[fadeSlideDelay_1.4s_ease-out]">
          Search, Like & Explore trending movies now.
        </p>
      </div>
        </div>
        <style>{`
          @keyframes fadeSlide {from {opacity:0; transform:translateY(18px);} to {opacity:1; transform:translateY(0);} }
          @keyframes fadeSlideDelay {from {opacity:0; transform:translateY(22px);} to {opacity:1; transform:translateY(0);} }
        `}</style>
    </section>
    );
};
export default Hero;