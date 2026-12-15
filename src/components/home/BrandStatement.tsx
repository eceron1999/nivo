function BrandStatement() {
    return (
        <section className="w-full px-6 py-16 md:px-8 md:py-24">
            <div className="flex flex-col items-center mx-auto w-full max-w-7xl gap-4">
                <span className="text-xs font-semibold text-nivo-gold uppercase tracking-[0.25em]">
                    The Nivo Philosophy
                </span>

                <h2 className="max-w-3xl text-3xl font-semibold text-center leading-tight tracking-tight md:text-5xl md:leading-[1.15]">
                    Technology should do more than work. It should inspire.
                </h2>

                <p className="text-base font-medium text-nivo-gold tracking-wide md:text-lg">
                    Technology. Refined.
                </p>

                {/* Divider */}
                <div aria-hidden="true" className='w-12 h-px mt-2 bg-nivo-gold/70'></div>

                <p className="max-w-2xl text-sm text-nivo-muted text-center leading-relaxed md:text-base">
                    Thoughtful design. Purposeful innovation. Everyday performance.
                </p>
            </div>
        </section>
    )
}

export default BrandStatement