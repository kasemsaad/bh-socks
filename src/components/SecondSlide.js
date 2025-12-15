import React, { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchSecondSlides } from '../redux/actions/appActions';
import { getFullImageUrl } from '../utils/imageUtils';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './css/Slideshow.css';
import { getCurrentLanguage } from '../utils/languageUtils';
import { Link } from 'react-router-dom';

const SecondSlide = () => {
  const dispatch = useDispatch();
  const sliderRef = useRef(null);
  const secondSlides = useSelector((state) => state.app.secondSlides);
  const loading = useSelector((state) => state.app.loading);
  const error = useSelector((state) => state.app.error);

  useEffect(() => {
    dispatch(fetchSecondSlides());
  }, [dispatch]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error loading second slides: {error}</p>;
  }

  if (secondSlides.length === 0) {
    return <p></p>;
  }

  const currentLanguage = getCurrentLanguage();

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  const handleClick = (e) => {
    const slideWidth = e.currentTarget.offsetWidth;
    const clickPosition = e.clientX - e.currentTarget.getBoundingClientRect().left;

    if (clickPosition > slideWidth * 0.75) {
      sliderRef.current.slickNext();
    } else if (clickPosition < slideWidth * 0.25) {
      sliderRef.current.slickPrev();
    }
  };

  return (
    <div className="second-slide_container">
      <Slider ref={sliderRef} {...settings}>
        {secondSlides.map((slide, index) => (
          <div key={index} className="second-slide_slide" onClick={handleClick}>
            <div
              className="second-slide_image"
              style={{ backgroundImage: `url(${getFullImageUrl(slide.image)})` }}
            >
              <div
                className="second-slide_description-overlay"
                style={{
                  left: currentLanguage === 'ar' ? 'unset' : '25%',
                  right: currentLanguage === 'ar' ? '25%' : 'unset',
                }}
              >
                <p className="text-4xl">{currentLanguage === 'ar' ? slide.ar_description : slide.en_description}</p>
                {slide.link && (
                  <Link to={slide.link} className="second-slide_link">
                    {currentLanguage === 'ar' ? 'عرض المزيد' : 'Read more'}
                  </Link>
                )}
              </div>
              <div className="button-content mt-4">
                <button 
                  className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full"
                  onClick={() => window.location.href = slide.link}
                >
                  {currentLanguage === 'ar' ? 'عرض المزيد' : 'Read more'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default SecondSlide;
