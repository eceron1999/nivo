import aurelX1 from '../../assets/images/aurel-x1.png'

function FeaturedProducts() {
    return (
        <section className="w-full px-6 py-12 bg-nivo-surface md:px-8 md:py-16">
            <div className="mx-auto w-full max-w-7xl">
                <h2 className="text-2xl font-semibold tracking-tight text-center">Featured Products</h2>

                <div className="mt-8 bg-nivo-bg border border-nivo-border rounded-2xl overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="relative flex items-center justify-center h-70 bg-nivo-bg sm:h-90 lg:h-120">
                            <img src={aurelX1} alt="" className='w-full h-full object-contain p-8 lg:p-12' />
                        </div>
                        
                        <div className='flex flex-col justify-center p-6 sm:p-8 lg:p-12'>
                            <span className='text-xs font-semibold uppercase tracking-[0.2em] text-nivo-gold'>
                                AUREL &bull; AUDIO
                            </span>

                            {/* Heading */}
                            <h3 className='text-3xl font-semibold mt-3 tracking-tight text-white'>
                                AUREL X1
                            </h3>

                            {/* Description */}
                            <p className='text-sm leading-relaxed mt-4 text-nivo-muted'>
                                Experience immersive sound with precision-engineered drivers, rich detail, and a refined wireless design.
                            </p>
                            
                            {/* Price */}
                            <p className='text-2xl font-semibold tracking-tight mt-6 text-white'>
                                $249.00
                            </p>

                            {/* Product Button */}
                            
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FeaturedProducts