import Link from "next/link";

export default function Section2() {
    return (
        <>
            {/*================= Mission section start =================*/}
            <section className="vl-mission-area fix pt-100 pb-70">
    <div className="container">
        <div className="row align-items-end">
            <div className="col-lg-6 mb-30">
                <div className="vl-mission-content-inner mr-60">
                    {/* section title */}
                    <div className="vl-section-title">
                        <h5 className="subtitle">Our Mission & Vision</h5>
                        <h2 className="title text-anime-style-3 pt-16 pb-16">
                            Driven by Care, Guided by Dental Excellence
                        </h2>
                        <p className="para pb-32">
                            At Dr. Sabina Aggarwal’s Dental Clinic, our mission is to deliver ethical,
                            advanced, and patient-focused dental care that enhances oral health,
                            confidence, and overall well-being.
                        </p>
                    </div>

                    {/* mission tabs */}
                    <div className="vl-mission-tabs">
                        <div className="vl-tab-heading-content">
                            <ul className="nav nav-pills" id="pills-tab" role="tablist">
                                <li className="nav-item" role="presentation">
                                    <button
                                        className="nav-link active"
                                        id="pills-home-tab"
                                        data-bs-toggle="pill"
                                        data-bs-target="#pills-home"
                                        type="button"
                                        role="tab"
                                        aria-selected="true"
                                    >
                                        <span className="tab-title">Our Vision</span>
                                    </button>
                                </li>

                                <li className="nav-item" role="presentation">
                                    <button
                                        className="nav-link"
                                        id="pills-profile-tab"
                                        data-bs-toggle="pill"
                                        data-bs-target="#pills-profile"
                                        type="button"
                                        role="tab"
                                        aria-selected="false"
                                    >
                                        <span className="tab-title">Our Journey</span>
                                    </button>
                                </li>

                                <li className="nav-item" role="presentation">
                                    <button
                                        className="nav-link"
                                        id="pills-contact-tab"
                                        data-bs-toggle="pill"
                                        data-bs-target="#pills-contact"
                                        type="button"
                                        role="tab"
                                        aria-selected="false"
                                    >
                                        <span className="tab-title">Why Choose Us</span>
                                    </button>
                                </li>
                            </ul>
                        </div>

                        <div className="tab-content" id="pills-tabContent">
                            {/* Vision */}
                            <div className="tab-pane fade show active" id="pills-home" role="tabpanel">
                                <div className="vl-tab-content">
                                    <p className="para pt-30 pb-20">
                                        <span>Patient-First Vision:</span> To become a trusted dental care
                                        destination known for compassionate treatment, clinical precision,
                                        and long-lasting smile transformations.
                                    </p>
                                    <p className="para pb-32">
                                        <span>Excellence & Innovation:</span> We continuously embrace modern
                                        techniques, advanced technology, and ongoing education to provide
                                        world-class dental solutions.
                                    </p>
                                    <div className="vl-tab-btn">
                                        <Link href="/contact" className="vl-btn-primary">
                                            Book Appointment
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* History */}
                            <div className="tab-pane fade" id="pills-profile" role="tabpanel">
                                <div className="vl-tab-content">
                                    <p className="para pt-30 pb-20">
                                        <span>Experience & Trust:</span> With years of clinical experience,
                                        Dr. Sabina Aggarwal has built a practice rooted in trust, transparency,
                                        and patient satisfaction.
                                    </p>
                                    <p className="para pb-32">
                                        <span>Steady Growth:</span> From routine dental care to advanced cosmetic
                                        and restorative procedures, our journey reflects consistent excellence
                                        and patient confidence.
                                    </p>
                                    <div className="vl-tab-btn">
                                        <Link href="/contact" className="vl-btn-primary">
                                            Meet Our Team
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Why Choose Us */}
                            <div className="tab-pane fade" id="pills-contact" role="tabpanel">
                                <div className="vl-tab-content">
                                    <p className="para pt-30 pb-20">
                                        <span>Personalized Care:</span> Every patient receives individualized
                                        attention, clear explanations, and treatment plans tailored to their
                                        specific needs.
                                    </p>
                                    <p className="para pb-32">
                                        <span>Comfort & Safety:</span> We focus on pain-free dentistry,
                                        hygiene excellence, and a warm environment that puts patients at ease.
                                    </p>
                                    <div className="vl-tab-btn">
                                        <Link href="/contact" className="vl-btn-primary">
                                            Start Your Smile Journey
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Image & Counter */}
            <div className="col-lg-6 mb-30">
                <div className="vl-mission-iner-thumb">
                    <div className="vl-mission-thumb-iner reveal image-anime">
                        <img className="w-100" src="assets/img/service/two.avif" alt="" />
                    </div>

                    <div className="vl-tab-counter-box">
                        <div className="vl-icon">
                            <span>
                                <img className="circle" src="assets/img/icons/vl-counter-icon-1.1.svg" alt="" />
                            </span>
                        </div>
                        <div className="vl-counter-content">
                            <h3>
                                <span className="title counter">15</span>
                                <span>+</span>
                            </h3>
                            <span className="deseg">Years of Dental Excellence</span>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
</section>

            {/*================= Mission section End =================*/}
        </>
    );
}
