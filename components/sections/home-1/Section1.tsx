"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "@/node_modules/react-modal-video/css/modal-video.css";
import ModalVideo from "react-modal-video";
import { useState } from "react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import Link from "next/link";
const swiperOptions = {
  modules: [Autoplay, Pagination, Navigation],
  slidesPerView: 1,
  spaceBetween: 0,
  autoplay: {
    delay: 4000,
    disableOnInteraction: false,
  },
  loop: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
};

export default function Section1() {
  const [isOpen, setOpen] = useState(false);

  return (
    <>
      {/*================= Banner section start =================*/}
      <Swiper {...swiperOptions} id="banner-slid1e" className="swiper owl-carousel owl-theme position-relative">
        <div className="swiper-wrapper">
          <SwiperSlide className="swiper-slide">
            {/* single slider */}
            <div className="vl-banner-area" data-background="./assets/img/banner/1.png">
              <div className="shape shape-1">
                <img src="assets/img/shape/vl-hero-shape-1.1.svg" alt="" />
              </div>
              <div className="container">
                <div className="row">
                  <div className="col-lg-6 fix">
                    <div className="vl-banner-area-content fix p-relative">
                      <h5 className="subtitle">Your Trusted Dental Care Partner</h5>

                      <h1 className="title text-anime-style-3 pt-16 pb-16">
                        Confident Smiles Start With <br />
                        Dr. Sabina Aggarwal
                      </h1>

                      <p className="para pb-32">
                        Comprehensive dental treatments at Ultratech Dental Clinic,
                        focused on comfort, precision, and lasting results.
                      </p>

                      {/* btn */}
                      <div className="vl-hero-btn" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                        <Link href="/contact" className="vl-btn-primary">
                          Book An Appoinment
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            {/* single slider */}
            <div className="vl-banner-area" data-background="./assets/img/banner/2.jpg">
              <div className="shape shape-1">
                <img src="assets/img/shape/vl-hero-shape-1.1.svg" alt="" />
              </div>
              <div className="container">
                <div className="row">
                  <div className="col-lg-6 fix">
                    <div className="vl-banner-area-content fix p-relative">
                      <h5 className="subtitle">Family-Friendly Dental Care</h5>

                      <h1 className="title text-anime-style-3 pt-16 pb-16">
                        Gentle & Reliable Dentistry <br />
                        For Your Entire Family
                      </h1>

                      <p className="para pb-32">
                        Personalized dental care for children, adults, and seniors,
                        delivered with compassion and clinical excellence.
                      </p>

                      {/* btn */}
                      <div className="vl-hero-btn" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                        <Link href="/contact" className="vl-btn-primary">
                          Book An Appoinment
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide className="swiper-slide">
            {/* single slider */}
            <div className="vl-banner-area" data-background="./assets/img/banner/3.png">
              <div className="shape shape-1">
                <img src="assets/img/shape/vl-hero-shape-1.1.svg" alt="" />
              </div>
              <div className="container">
                <div className="row">
                  <div className="col-lg-6 fix">
                    <div className="vl-banner-area-content fix p-relative">
                      <h5 className="subtitle">Your Smile Matters</h5>

                      <h1 className="title text-anime-style-3 pt-16 pb-16">
                        Start Your Journey <br />
                        To a Healthier, Confident Smile
                      </h1>

                      <p className="para pb-32">
                        Book your consultation with Dr. Sabina Aggarwal at Ultratech Dental Clinic
                        and experience personalized dental care you can trust.
                      </p>

                      {/* btn */}
                      <div className="vl-hero-btn" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                        <Link href="/contact" className="vl-btn-primary">
                          Book An Appoinment
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </div>
        <div className="swiper-pagination"></div>
      </Swiper>
      {/*================= Banner section End =================*/}
      <ModalVideo channel="youtube" isOpen={isOpen} videoId="3MdqSkr7yfs-U" onClose={() => setOpen(false)} />
    </>
  );
}
