import { useState, useRef } from 'react'
import ButtonLink from '../ui/ButtonLink'
import elaraAir from '../../assets/images/elara-laptop.png'
import solisMini from '../../assets/images/solis-phone.png'
import nexoTab8 from '../../assets/images/nexo-tablet.png'
import sonaraBudsPro from '../../assets/images/sonara-audio.png'

type Product = {
    image: string
    brand: string
    category: string
    name: string
    description: string
    price: number
    link: string
}

const featuredProducts: Product[] = [
    {
        name: 'ELARA Air',
        image: elaraAir,
        brand: 'ELARA',
        category: 'Laptops',
        description: 'A versatile 2-in-1 laptop featuring a refined touchscreen display and detachable keyboard, designed to support productivity, creativity, and flexibility wherever your day takes you.',
        price: 1299,
        link: '/products/elara-air',
    },
    {
        name: 'SOLIS Mini',
        image: solisMini,
        brand: 'SOLIS',
        category: 'Smartphones',
        description: 'Compact by design, powerful by nature. SOLIS Mini combines a vibrant display, capable performance, and a sleek, refined form for effortless everyday use.',
        price: 699,
        link: '/products/solis-mini',
    },
    {
        name: 'NEXO Tab 8',
        image: nexoTab8,
        brand: 'NEXO',
        category: 'Tablets',
        description: 'A compact tablet featuring a crisp display, refined metal finish, and versatile performance, thoughtfully designed for productivity and entertainment wherever life takes you.',
        price: 549,
        link: '/products/nexo-tab-8',
    },
    {
        name: 'SONARA Buds Pro',
        image: sonaraBudsPro,
        brand: 'SONARA',
        category: 'Audio',
        description: 'Experience immersive sound with adaptive noise cancellation, rich audio, and a comfortable fit, all brought together in a compact, refined design for everyday listening.',
        price: 199,
        link: '/products/sonara-buds-pro',
    },
]

const currencyFormatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
})

function FeaturedProducts() {
    const [activeIndex, setActiveIndex] = useState(0)

    const { name, image, brand, category, description, price, link } = featuredProducts[activeIndex]

    const touchStartX = useRef<number | null>(null);

    function handleNext() {
        setActiveIndex(currentIndex => {
            if (currentIndex === featuredProducts.length - 1) {
                return 0
            } else {
                return currentIndex + 1
            }
        })
    }

    function handlePrevious() {
        setActiveIndex(currentIndex => {
            if (currentIndex === 0) {
                return featuredProducts.length - 1
            } else {
                return currentIndex - 1
            }
        })
    }

    function handleTouchStart(e: React.TouchEvent<HTMLDivElement>) {
        touchStartX.current = e.touches[0].clientX
    }

    function handleTouchEnd(e: React.TouchEvent<HTMLDivElement>) {
        if (touchStartX.current === null) {
            return
        }

        const touchEndX = e.changedTouches[0].clientX;

        const swipeDistance = touchStartX.current - touchEndX;

        if (swipeDistance > 60) {
            handleNext()
        } else if (swipeDistance < -60) {
            handlePrevious()
        }

        touchStartX.current = null
    }

    return (
        <section className="w-full px-6 pt-12 pb-16 bg-nivo-surface md:px-8 md:pb-20">
            <div className="mx-auto w-full max-w-7xl">
                <h2 className="text-2xl font-semibold tracking-tight text-center">Featured Products</h2>

                {/* Product Card */}
                <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} className="relative mt-8 py-4 bg-nivo-bg border border-nivo-border rounded-2xl overflow-hidden lg:py-0">
                    {/* Left Arrow Button */}
                    <button type='button' onClick={handlePrevious} aria-label='Previous product' className='hidden sm:flex absolute left-4 items-center justify-center top-1/2 -translate-y-1/2 w-11 h-11 z-10 text-xl font-medium text-nivo-gold bg-nivo-surface/90 border border-nivo-border rounded-full shadow-lg backdrop-blur-sm cursor-pointer transition-all duration-200 hover:border-nivo-gold hover:bg-nivo-bg active:bg-nivo-bg active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nivo-gold focus-visible:ring-offset-2 focus-visible:ring-offset-nivo-bg'>
                        {'<'}
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* Image */}
                        <div className="relative flex items-center justify-center h-70 bg-nivo-bg sm:h-90 lg:h-120">
                            <img src={image} alt={name} className='w-full h-full object-contain p-8 lg:py-12 lg:pr-12 lg:pl-18' />
                        </div>
                        
                        <div className='flex flex-col justify-center px-8 pb-5 sm:p-8 md:px-10 lg:justify-between lg:py-12 lg:pl-12 lg:pr-18'>
                            {/* Label */}
                            <span className='text-xs font-semibold uppercase tracking-[0.2em] text-nivo-gold sm:mt-6 lg:mt-0'>
                                {brand} &bull; {category}
                            </span>

                            {/* Product Name */}
                            <h3 className='text-3xl font-semibold mt-6 tracking-tight text-center text-white'>
                                {name}
                            </h3>

                            {/* Description */}
                            <p className='max-w-sm text-sm mx-auto mt-4 leading-relaxed text-center text-nivo-muted'>
                                {description}
                            </p>

                            {/* Dots */}
                            <div className="flex items-center justify-center gap-2 mt-6">
                                {featuredProducts.map((product, index) => (
                                    <button key={product.name} type='button' aria-label={`Go to ${product.name}`} onClick={() => setActiveIndex(index)} aria-current={activeIndex === index ? 'true' : undefined} className={`h-1.5 rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nivo-gold transition-all duration-300 ease-in-out ${activeIndex === index ? 'w-8 bg-nivo-gold' : 'w-2 bg-nivo-muted/50'}`}>
                                    </button>
                                ))}
                            </div>
                            
                            {/* Border */}
                            <div className='flex flex-col items-center gap-4 mt-4 pt-6 border-t border-nivo-border min-[400px]:flex-row min-[400px]:items-end min-[400px]:justify-between min-[400px]:gap-3 min-[400px]:pt-8 lg:mt-0 lg:pb-0'>
                                {/* Price */}
                                <p className='text-2xl font-semibold tracking-tight text-white'>
                                    {currencyFormatter.format(price)}
                                </p>

                                {/* Product Button */}
                                <ButtonLink to={link} size="medium" className='shrink-0'>
                                    Discover Product
                                </ButtonLink>
                            </div>
                        </div>
                    </div>
                    
                    {/* Right Arrow Button */}
                    <button type='button' onClick={handleNext} aria-label='Next product' className='hidden sm:flex absolute right-4 items-center justify-center top-1/2 -translate-y-1/2 w-11 h-11 z-10 text-xl font-medium text-nivo-gold bg-nivo-surface/90 border border-nivo-border rounded-full shadow-lg backdrop-blur-sm cursor-pointer transition-all duration-200 hover:border-nivo-gold hover:bg-nivo-bg active:bg-nivo-bg active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nivo-gold focus-visible:ring-offset-2 focus-visible:ring-offset-nivo-bg'>
                        {'>'}
                    </button>

                </div>
            </div>
        </section>
    )
}

export default FeaturedProducts