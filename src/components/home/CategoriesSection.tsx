import { Link } from 'react-router'
import aurelX1Image from '../../assets/images/aurel-x1.png'
import vyraBudsImage from '../../assets/images/vyra-move-earbuds.png'
import sonaraBudsImage from '../../assets/images/sonara-buds-pro.png'

function CategoriesSection() {
    const linkClasses = "group flex flex-col bg-nivo-surface border border-nivo-border rounded-2xl overflow-hidden active:border-nivo-gold active:bg-nivo-bg hover:border-nivo-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-nivo-gold focus-visible:ring-offset-2 focus-visible:ring-offset-nivo-bg transition-colors duration-200"
    const imgDivClasses = "relative flex items-center justify-center aspect-[4/3] overflow-hidden"
    const imgClasses = "w-full h-full object-cover"
    const imgLabelClasses = "text-base font-semibold px-4 py-3 text-center border-t border-nivo-border"

    return (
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
    )
}

export default CategoriesSection