import aurelX1 from '../../assets/images/aurel-x1.png'
import ButtonLink from '../ui/ButtonLink'

function FeaturedProducts() {
    return (
        <section className="w-full px-6 py-12 bg-nivo-surface md:px-8 md:py-16">
            <div className="mx-auto w-full max-w-7xl">
                <h2 className="text-2xl font-semibold tracking-tight text-center">Featured Products</h2>

                <div className="mt-8 py-4 bg-nivo-bg border border-nivo-border rounded-2xl overflow-hidden lg:py-0">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        <div className="relative flex items-center justify-center h-70 bg-nivo-bg sm:h-90 lg:h-120">
                            <img src={aurelX1} alt="" className='w-full h-full object-contain p-8 lg:p-12' />
                        </div>
                        
                        <div className='flex flex-col justify-center px-8 pb-10 sm:p-8 md:px-10 lg:p-12'>
                            {/* Label */}
                            <span className='text-xs font-semibold uppercase tracking-[0.2em] text-nivo-gold'>
                                AUREL &bull; AUDIO
                            </span>

                            {/* Product Name */}
                            <h3 className='text-3xl font-semibold mt-8 tracking-tight text-center text-white'>
                                AUREL X1
                            </h3>

                            {/* Description */}
                            <p className='max-w-sm text-sm mx-auto mt-4 leading-relaxed text-center text-nivo-muted'>
                                Experience immersive sound with precision-engineered drivers, rich detail, and a refined wireless design.
                            </p>
                            
                            <div className='flex items-end justify-between mt-8 pt-8 gap-3 border-t border-nivo-border'>
                                {/* Price */}
                                <p className='text-2xl font-semibold tracking-tight text-white'>
                                    $249.00
                                </p>

                                {/* Product Button */}
                                <ButtonLink to="/products/aurel-x1" size="medium" className='shrink-0'>
                                    Discover Product
                                </ButtonLink>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FeaturedProducts