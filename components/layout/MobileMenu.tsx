"use client";

import Link from "next/link";
import { useState } from "react";

interface MobileMenuProps {
    isMobileMenu: boolean;
    handleMobileMenu: () => void;
    offcanvas_bg?: string;
    offcanvas_menu?: string;
    offcanvas_social?: string;
}

export default function MobileMenu({ isMobileMenu, handleMobileMenu, offcanvas_bg, offcanvas_menu, offcanvas_social }: MobileMenuProps) {
    const [isAccordion, setIsAccordion] = useState(0);
    const handleAccordion = (key: any) => {
        setIsAccordion((prevState) => (prevState === key ? null : key));
    };
    return (
        <>
            {isMobileMenu && <div className="vl-offcanvas-overlay vl-offcanvas-overlay-open" onClick={handleMobileMenu} />}

            {/* offcanvas menu start */}
            <div className={`vl-offcanvas vl-offcanvas-bg-1 ${isMobileMenu ? "vl-offcanvas-open" : ""} ${offcanvas_bg}`}>
                <div className="vl-offcanvas-wrapper">
                    <div className="vl-offcanvas-header d-flex justify-content-between align-items-center mb-40">
                        <div className="vl-offcanvas-logo">
                            <Link href="/">
                                <img src="assets/img/logo/vl-logo-1.1.png" alt="" />
                            </Link>
                        </div>
                        <div className="vl-offcanvas-close">
                            <button className="vl-offcanvas-close-toggle" onClick={handleMobileMenu}>
                                <i className="fal fa-times" />
                            </button>
                        </div>
                    </div>
                    <div className={`vl-offcanvas-menu ${offcanvas_menu} d-lg-none mb-40`}>
                        <nav>
                            <ul>
                                <li className={`has-dropdown ${isAccordion == 1 ? "active" : ""}`}>
                                    <Link href="#" onClick={() => handleAccordion(1)}>
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/about">About us</Link>
                                </li>
                                <li className={`has-dropdown ${isAccordion == 2 ? "active" : ""}`}>
                                    <Link href="/service" onClick={() => handleAccordion(2)}>
                                        Services
                                        <span>
                                            <i className="fa-regular fa-angle-down" />
                                        </span>
                                    </Link>
                                    <ul className="sub-menu" style={{ display: `${isAccordion == 2 ? "block" : "none"}` }}>
                                        <li><Link href="/tooth-colored-fillings">Tooth-Colored Fillings</Link></li>
                                        <li><Link href="/extractions">Extractions</Link></li>
                                        <li><Link href="/specialty-treatments">Specialty Treatments</Link></li>
                                        <li><Link href="/teeth-whitening">Teeth Whitening</Link></li>
                                        <li><Link href="/veneers">Veneers</Link></li>
                                        <li><Link href="/smile-makeovers">Smile Makeovers</Link></li>
                                        <li><Link href="/braces-metal-ceramic">Braces (Metal & Ceramic)</Link></li>
                                        <li><Link href="/clear-aligners-invisalign">Clear Aligners (Invisalign)</Link></li>
                                        <li><Link href="/dental-implants">Single or Full-Mouth Implants</Link></li>
                                        <li><Link href="/bone-grafting">Bone Grafting</Link></li>
                                        <li><Link href="/root-canal-therapy">Root Canal Therapy</Link></li>
                                        <li><Link href="/root-canal-retreatment">Re-treatment of Root Canals</Link></li>
                                        <li><Link href="/scaling">Scaling</Link></li>
                                        <li><Link href="/gummy-smile-treatment">Treatment for Gummy Smile</Link></li>
                                        <li><Link href="/gum-depigmentation">Depigmentation of Gums</Link></li>
                                        <li><Link href="/laser-gum-treatment">Laser Treatment for Gums</Link></li>
                                        <li><Link href="/restricted-mouth-opening-treatment">Restricted Mouth Opening Treatment</Link></li>
                                        <li><Link href="/crowns-bridges">Crowns & Bridges</Link></li>
                                        <li><Link href="/dentures">Partial & Complete Dentures</Link></li>
                                        <li><Link href="/child-friendly-dental-care">Child-Friendly Checkups</Link></li>
                                        <li><Link href="/habit-breaking-appliances">Habit-Breaking Appliances</Link></li>
                                        <li><Link href="/wisdom-tooth-removal">Wisdom Tooth Removal</Link></li>
                                        <li><Link href="/minor-oral-surgery">Minor Surgical Procedures</Link></li>
                                        <li><Link href="/dental-mouth-guards">Dental & Sports Mouth Guards Fabrication</Link></li>

                                    </ul>
                                    <button className="vl-menu-close" onClick={() => handleAccordion(2)}>
                                        <i className="fas fa-chevron-right" />
                                    </button>
                                </li>
                                <li className={`has-dropdown ${isAccordion == 4 ? "active" : ""}`}>
                                    <Link href="/blog" onClick={() => handleAccordion(4)}>
                                        Blogs
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/contact">Contact</Link>
                                </li>
                            </ul>
                        </nav>
                    </div>
                    <div className="vl-offcanvas-info mb-40">
                        <h3 className="vl-offcanvas-sm-title">Contact Us</h3>
                        <span>
                            <Link href="#">
                                <span>
                                    <img src="assets/img/icons/vl-footer-icon-1.1.svg" alt="" />
                                </span>
                                +91 98113 55408
                            </Link>
                        </span>
                        <br />
                        <span>
                            <Link href="#">
                                <span>
                                    <img src="assets/img/icons/vl-footer-icon-1.3.svg" alt="" />
                                </span>
                                drsabina@clinic.com
                            </Link>
                        </span>
                        <br />
                        <span>
                            <Link href="#">
                                <span>
                                    <img src="assets/img/icons/vl-footer-icon-1.2.svg" alt="" />
                                </span>
                                G Block, 36, Sarita Vihar, New Delhi, 110076
                            </Link>
                        </span>
                    </div>
                    <div className="vl-offcanvas-social mb-40">
                        <h3 className="vl-offcanvas-sm-title">Follow Us</h3>
                        <div className={`vl-footer-social ${offcanvas_social}`}>
                            <ul>
                                <li>
                                    <Link href="#">
                                        <i className="fa-brands fa-facebook-f" />
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#">
                                        <i className="fa-brands fa-linkedin-in" />
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#">
                                        <i className="fa-brands fa-instagram" />
                                    </Link>
                                </li>
                                <li>
                                    <Link href="#">
                                        <i className="fa-brands fa-youtube" />
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
