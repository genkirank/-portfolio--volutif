const Hero = () => {
    return (
        <section className="min-h-screen bg-[#0D0D0D] flex flex-col justify-center px-20 relative">
            <div className="flex flex-col">
                {/* Le texte plein */}
                <h1 className="text-[120px] font-extrabold text-white leading-none uppercase tracking-tighter">
                    Raphaël
                </h1>

                {/* Le texte en contour (Le fameux Stroke) */}
                <h2 className="text-[120px] font-extrabold leading-none uppercase tracking-tighter ml-32"
                    style={{
                        WebkitTextStroke: '2px white',
                        color: 'transparent'
                    }}>
                    Luis
                </h2>
            </div>

            {/* Le bouton Start */}
            <div className="absolute bottom-10 right-20">
                <div className="w-32 h-32 rounded-full border-2 border-white flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors cursor-pointer">
                    <span className="uppercase font-bold text-xl">Start</span>
                </div>
            </div>
        </section>
    );
};

export default Hero;