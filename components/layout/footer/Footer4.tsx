import Link from "next/link";

export default function Footer() {
    return (
        <>
            {/*================= Footer section start =================*/}
            <section className="vl-footer-4 vl-footer-margin-top-minus vl-footer-bg-4 pt-240">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="vl-footer-widget-1">
                                <div className="vl-footer-logo">
                                    <Link href="/">
                                        <img src="assets/img/logo/vl-footer-logo4.2.png" alt="" />
                                    </Link>
                                </div>
                                <div className="vl-footer-content">
                                     <p className="pt-24 pb-24">
                                        Dr. Sabina Aggarwal is committed to <br />
                                        delivering gentle, advanced <br />
                                        dental care for patients of all <br />
                                        ages with a focus on long-term oral health.
                                    </p>
                                </div>
                                <div className="vl-footer-social">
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
                        <div className="col-lg-2 col-md-6 mb-30">
                            <div className="vl-footer-widget-2">
                                <h3 className="vl-footer-widget-title mb-24">Quick Links</h3>
                                <div className="vl-footer-menu">
                                    <ul>
                                        <li>
                                            <Link href="/">Home </Link>
                                        </li>
                                        <li>
                                            <Link href="/about">About Us</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Appointment</Link>
                                        </li>
                                        <li>
                                            <Link href="/blog">News &amp; Blog</Link>
                                        </li>
                                        <li>
                                            <Link href="/service">Service</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 mb-30">
                            <div className="vl-footer-widget-3 ml-40">
                                <h3 className="vl-footer-widget-title mb-24">Our Services</h3>
                                <div className="vl-footer-menu">
                                   <ul>
                                        <li>
                                            <Link href="#">Tooth-Colored Fillings</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Extractions</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Specialty Treatments</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Teeth Whitening</Link>
                                        </li>
                                        <li>
                                            <Link href="#">Veneers</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-6 mb-30">
                            <div className="vl-footer-widget-4">
                                <h3 className="vl-footer-widget-title mb-24">Subscribe Newsletter</h3>
                                {/* subcribe form */}
                                <div className="vl-newslater-form">
                                    <input name="email" type="email" placeholder="Enter Your Email" />
                                    <button type="submit" className="w-100 mt-16 vl-btn-primar4y">
                                        Subscribe
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="container">
                    <div className="vl-footer-copyright-text-4">
                        <div className="row">
                            <div className="col-lg-6">
                                <p className="para">© 2026 Dr. Sabina Aggarwal. All Rights Reserved.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/*================= Footer section End =================*/}
        </>
    );
}
