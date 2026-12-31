import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'

const slides = [
  {
    title: ['Quality work', 'on every job,', 'guaranteed.'],
    subtitle: 'Contact Us Today!',
    images: [
      {
        src: '/Images/Pictures/Iowa State Maximum Security Prison/121.JPG',
        alt: 'A Bruns Headering team member at the Iowa State Maximum Security Prison project',
      },
    ],
  },
  {
    title: ['Certified', 'professionals'],
    images: [
      { src: '/Images/Pictures/igshpa.jpg', alt: 'IGSHPA' },
      { src: '/Images/Pictures/NATE.jpg', alt: 'NATE' },
    ],
  },
  {
    title: ['Ultra heavy duty', 'purge cart.'],
    subtitle: 'Power for the Biggest Jobs.',
    images: [{ src: '/Images/Pictures/IMG_20130606_152238_707.jpg', alt: 'Purge cart' }],
  },
]

function HomeCarousel() {
  const [swiper, setSwiper] = useState(null)
  const [activeSlide, setActiveSlide] = useState(0)

  return (
    <section
      className="home-carousel"
      aria-label="Bruns Headering highlights"
      aria-roledescription="carousel"
      style={{ '--background-offset': `${activeSlide * -3}%` }}
    >
      <Swiper
        onSwiper={setSwiper}
        onSlideChange={(instance) => setActiveSlide(instance.activeIndex)}
        rewind
        speed={600}
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.title[0]}>
            {({ isActive }) => (
              <div className="home-slide" role="group" aria-roledescription="slide"
                aria-label={`${index + 1} of ${slides.length}`} aria-hidden={!isActive}>
                <div className="home-slide-copy">
                  <h2 aria-label={slide.title.join(' ')}>
                    {slide.title.map((line) => <span key={line}>{line}</span>)}
                  </h2>
                  {slide.subtitle && <p><span>{slide.subtitle}</span></p>}
                </div>
                <div className={`home-slide-images${slide.images.length > 1 ? ' certifications' : ''}`}>
                  {slide.images.map((image) => <img key={image.src} src={image.src} alt={image.alt} />)}
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
      <button className="home-carousel-arrow previous" type="button" aria-label="Previous slide"
        onClick={() => swiper?.slidePrev()}>‹</button>
      <button className="home-carousel-arrow next" type="button" aria-label="Next slide"
        onClick={() => swiper?.slideNext()}>›</button>
      <div className="home-carousel-dots" aria-label="Choose a slide">
        {slides.map((slide, index) => (
          <button key={slide.title[0]} type="button" aria-label={`Go to slide ${index + 1}`}
            aria-current={activeSlide === index ? 'true' : undefined}
            onClick={() => swiper?.slideTo(index)} />
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <title>Bruns Headering Inc.</title>
      <HomeCarousel />
      <div className="home-content">
        <h2>About Us.</h2>
        <p>
          Bruns Headering Inc. was founded in 2003 by Eric and Caleb Bruns. We are specialists in the
          tie-in installation of vertical and horizontal geothermal systems. Ranging from residential
          to large educational, religious, governmental, and commercial facilities. We have worked with
          over a dozen different drilling contractors in eight states on over 100 commercial projects
          in the headering tie-in, flushing, purging, chemical introduction, and pressure check aspects
          of the geothermal installation. Bruns Headering Inc. is your "go to'' geothermal headering
          company. We are very proud of our work history and reputation. Bruns Headering Inc. has been
          involved in many high profile geothermal projects throughout the midwest. From the
          $130,000,000.00 Iowa Maximum Security Prison in Fort Madison, IA working alongside Union
          contractors in a PLA agreement. To the $71,000,000.00 UNL Nebraska Cornhuskers Housing
          Project. We are equipped with all fusion and excavation equipment for any size job. All our
          employees are certified for HDPE and stay up to date on all the latest geothermal trends.
        </p>

        <h2>What We Do.</h2>
        <p>
          Bruns Headering Inc. works with geothermal drilling contractors and other companies. Our role
          in the geothermal installation is the headering aspect of the install. We are equipped with
          all excavation and fusion equipment to header any size geothermal design. We have completed
          projects ranging from 14 bores to 1,052 bores. We also do the flushing, purging, water
          softening, and chemical induction, so that "Basically the driller just has to install the
          loops and we take care of the rest". Our goal on all of our projects is to install a trouble
          free system, be easy to work with, and complete on time.
        </p>

        <p>Eric and Caleb Bruns:</p>
        <p>
          <img src="/Images/Pictures/IMG_9128e.jpg" alt="Bruns Bros" width="200" height="200" />
        </p>
      </div>
    </>
  )
}
