import Link from "next/link";

export default function Section3() {
    return (
        <>
            {/*================= Work section start =================*/}
            <section className="vl-comon-black-bg fix p-relative z-index-1 pt-100 pb-70">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6 mx-auto">
                            <div className="vl-work-inner-content">
                                <div className="vl-section-title text-center mb-60">
                                    <h5 className="subtitle">Our Approach</h5>
                                    <h2 className="title pt-16 text-anime-style-3">
                                        Creating Healthier, Happier Smiles Every Day
                                    </h2>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        {/* single box item*/}
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="vl-work-icon-bo4x-inner">
                                <div className="icon">
                                    <span>
                                        <img src="assets/img/icons/vl-service-icon-inner1.1.svg" alt="" />
                                    </span>
                                    <div className="number">1</div>
                                </div>
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="/service">Comprehensive Consultation</Link>
                                    </h4>
                                    <p className="para pt-16">
                                        Every visit begins with a detailed consultation to understand your
                                        dental concerns, medical history, and smile goals.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* single box item*/}
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="vl-work-icon-bo4x-inner">
                                <div className="icon">
                                    <span>
                                        <img src="assets/img/icons/vl-service-icon-inner1.1.svg" alt="" />
                                    </span>
                                    <div className="number">2</div>
                                </div>
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="/service">Personalized Treatment</Link>
                                    </h4>
                                    <p className="para pt-16">
                                        Based on your needs, Dr. Sabina Aggarwal designs a customized
                                        treatment plan using modern techniques and advanced care.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* single box item*/}
                        <div className="col-lg-4 col-md-6 mb-30">
                            <div className="vl-work-icon-bo4x-inner">
                                <div className="icon">
                                    <span>
                                        <img src="assets/img/icons/vl-service-icon-inner1.1.svg" alt="" />
                                    </span>
                                    <div className="number">3</div>
                                </div>
                                <div className="content">
                                    <h4 className="title">
                                        <Link href="/service">Long-Term Dental Care</Link>
                                    </h4>
                                    <p className="para pt-16">
                                        We focus on preventive care, follow-ups, and long-term oral health
                                        to help you maintain a confident, healthy smile.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/*================= Work section End =================*/}
        </>
    );
}
