import aurelX1Image from '../assets/images/aurel-x1.png'
import sonaraBudsImage from '../assets/images/sonara-buds-pro.png'
import vyraBudsImage from '../assets/images/vyra-move-earbuds.png'
import { Link } from 'react-router'

function HomePage() {
  const linkClasses = "group flex flex-col bg-nivo-surface border border-nivo-border rounded-2xl overflow-hidden active:border-nivo-gold active:bg-nivo-bg hover:border-nivo-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nivo-gold focus-visible:ring-offset-2 focus-visible:ring-offset-nivo-bg transition-colors duration-200"
  const imgDivClasses = "relative flex items-center justify-center aspect-[4/3] overflow-hidden"
  const imgClasses = "w-full h-full object-cover"
  const imgLabelClasses = "text-base font-semibold px-4 py-3 text-center border-t border-nivo-border"

  return (
    <>
    {/* Hero Section */}
    <section aria-labelledby="hero-title" className="w-full min-h-[78svh] bg-nivo-hero md:min-h-[74svh] lg:min-h-0 lg:h-[73svh]">
      <div className="flex flex-col mx-auto max-w-7xl min-h-[74svh] px-6 pt-8 pb-6 sm:pb-12 lg:min-h-0 lg:h-full">
        <div className="flex flex-col flex-1 items-center justify-between gap-6 md:grid md:grid-cols-2 md:items-center md:gap-x-12">

          <div className='flex flex-col items-center md:col-start-1 md:row-start-1'>
            {/* Header */}
            <h1 id="hero-title" className="text-5xl font-medium text-center tracking-tight leading-[1.05] md:text-6xl">
              Technology. 
              <span className="block text-nivo-gold">Refined.</span>
            </h1>

            {/* Divider */}
            <div aria-hidden="true" className='w-9 h-px mt-4 bg-nivo-gold'></div>
          </div>

          <p className="max-w-md px-2 text-sm leading-relaxed text-nivo-muted text-center md:mx-auto md:text-lg">
            Thoughtfully selected technology, designed to elevate everyday life.
          </p>

          <div className="relative flex items-center justify-center md:col-start-2 md:row-start-1 md:row-span-3">
            <img src={aurelX1Image} alt='AUREL X1 premium over-ear headphones in matte black' className="w-full max-w-105 h-auto object-contain md:max-w-lg lg:max-w-110" />
          </div>

          <Link to="/products" className='w-full px-7 py-4 font-medium text-center text-nivo-bg bg-nivo-gold rounded-md cursor-pointer md:w-auto md:min-w-48 active:scale-[0.98] active:brightness-90 hover:brightness-95 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-nivo-gold/10 focus-visible:outline-2 focus-visible:outline-nivo-gold focus-visible:outline-offset-2 transition-all duration-200'>
            View All Products
          </Link>

        </div>
      </div>
    </section>

    {/* Categories Section */}
    <section className='w-full px-6 pt-10 pb-16 md:px-8 md:pt-12 md:pb-20'>
      <div className='mx-auto w-full max-w-7xl'>
        <h2 className='text-2xl font-semibold tracking-tight text-center'>Explore Categories</h2>

        <p className='mt-2 text-sm text-center text-nivo-muted'>
          Discover technology designed around you.
        </p>

        {/* Category Cards */}
        <div className="grid grid-cols-2 mt-8 gap-4 md:gap-6 lg:grid-cols-4">
          <Link to="/smartphones" className={linkClasses}>
            <div className={imgDivClasses}>
              <img src={aurelX1Image} alt="" className={imgClasses} />
            </div>

            <span className={imgLabelClasses}>Smartphones</span>
          </Link>

          <Link to="/laptops" className={linkClasses}>
            <div className={imgDivClasses}>
              <img src={sonaraBudsImage} alt="" className={imgClasses} />
            </div>  

            <span className={imgLabelClasses}>Laptops</span>
          </Link>

          <Link to="/tablets" className={linkClasses}>
            <div className={imgDivClasses}>
              <img src={vyraBudsImage} alt="" className={imgClasses} />
            </div>

            <span className={imgLabelClasses}>Tablets</span>
          </Link>

          <Link to="/audio" className={linkClasses}>
            <div className={imgDivClasses}>
              <img src={vyraBudsImage} alt="" className={imgClasses} />
            </div>

            <span className={imgLabelClasses}>Audio</span>
          </Link>
        </div>
      </div>
    </section>
    </>
  )
}

export default HomePage