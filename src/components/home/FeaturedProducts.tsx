import { useState, useRef } from 'react'
import ButtonLink from '../ui/ButtonLink'
import aurelX1 from '../../assets/images/aurel-audio.png'
import solisFlex14 from '../../assets/images/solis-laptop.png'
import elaraTabAir from '../../assets/images/elara-tablet.png'
import nexoEdge from '../../assets/images/nexo-phone.png'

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
        name: 'SOLIS Flex 14',
        image: solisFlex14,
        brand: 'SOLIS',
        category: 'Laptops',
        description: 'Designed for focused work and everyday versatility, bringing performance and refined design together in one portable experience.',
        price: 1499,
        link: '/products/solis-flex-14',
    },
    {
        name: 'NEXO Edge',
        image: nexoEdge,
        brand: 'NEXO',
        category: 'Smartphones',
        description: 'Modern design meets everyday performance. Experience a refined smartphone built to keep you connected wherever life takes you.',
        price: 899,
        link: '/products/nexo-edge',
    },
    {
        name: 'ELARA Tab Air',
        image: elaraTabAir,
        brand: 'ELARA',
        category: 'Tablets',
        description: 'A refined tablet experience designed for creativity, productivity, and entertainment, wherever inspiration takes you.',
        price: 749,
        link: '/products/elara-tab-air',
    },
    {
        name: 'AUREL X1',
        image: aurelX1,
        brand: 'AUREL',
        category: 'Audio',
        description: 'Experience immersive sound with precision-engineered drivers, rich detail, and a refined wireless design.',
        price: 249,
        link: '/products/aurel-x1',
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
        <section className="w-full px-6 py-12 bg-nivo-surface md:px-8 md:py-16">
            <div className="mx-auto w-full max-w-7xl">
                <h2 className="text-2xl font-semibold tracking-tight text-center">Featured Products</h2>

                {/* Product Card */}
                <div onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd} className="relative mt-8 py-4 bg-nivo-bg border border-nivo-border rounded-2xl overflow-hidden lg:py-0">
                    <button type='button' onClick={handlePrevious} aria-label='Previous product' className='hidden md:flex absolute left-4 items-center justify-center top-1/2 -translate-y-1/2 w-11 h-11 z-10 text-xl font-medium text-nivo-gold bg-nivo-surface/90 border border-nivo-border rounded-full shadow-lg backdrop-blur-sm cursor-pointer transition-all duration-200 hover:border-nivo-gold hover:bg-nivo-bg active:bg-nivo-bg active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nivo-gold focus-visible:ring-offset-2 focus-visible:ring-offset-nivo-bg'>
                        {'<'}
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-2">
                        {/* Image */}
                        <div className="relative flex items-center justify-center h-70 bg-nivo-bg sm:h-90 lg:h-120">
                            <img src={image} alt={name} className='w-full h-full object-contain p-8 lg:p-12' />
                        </div>
                        
                        <div className='flex flex-col justify-center px-8 pb-10 sm:p-8 md:px-10 lg:p-12'>
                            {/* Label */}
                            <span className='text-xs font-semibold uppercase tracking-[0.2em] text-nivo-gold'>
                                {brand} &bull; {category}
                            </span>

                            {/* Product Name */}
                            <h3 className='text-3xl font-semibold mt-8 tracking-tight text-center text-white'>
                                {name}
                            </h3>

                            {/* Description */}
                            <p className='max-w-sm text-sm mx-auto mt-4 leading-relaxed text-center text-nivo-muted'>
                                {description}
                            </p>
                            
                            <div className='flex items-end justify-between mt-8 pt-8 gap-3 border-t border-nivo-border'>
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
                    
                    <button type='button' onClick={handleNext} aria-label='Next product' className='hidden md:flex absolute right-4 items-center justify-center top-1/2 -translate-y-1/2 w-11 h-11 z-10 text-xl font-medium text-nivo-gold bg-nivo-surface/90 border border-nivo-border rounded-full shadow-lg backdrop-blur-sm cursor-pointer transition-all duration-200 hover:border-nivo-gold hover:bg-nivo-bg active:bg-nivo-bg active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nivo-gold focus-visible:ring-offset-2 focus-visible:ring-offset-nivo-bg'>
                        {'>'}
                    </button>
                </div>
            </div>
        </section>
    )
}

export default FeaturedProducts