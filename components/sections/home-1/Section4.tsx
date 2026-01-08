export default function Section4() {
    return (
        <>
            {/*================= Work section start =================*/}
            <section id="work" className="vl-work-area fix pt-100 pb-70">
    <div className="container">
        <div className="row">
            <div className="col-lg-6 mx-auto">
                <div className="vl-section-title text-center mb-60">
                    <h5 className="subtitle" data-aos="fade-up" data-aos-duration={800} data-aos-delay={300}>
                        Our Process
                    </h5>
                    <h2 className="title pt-16 text-anime-style-3">
                        Your Journey to a Healthy, Confident Smile
                    </h2>
                </div>
            </div>
        </div>

        <div className="row">
            <div className="col-lg-6 mb-30" data-aos="fade-right" data-aos-duration={800} data-aos-delay={300}>
                <div className="vl-work-tab mr-50">
                    <div className="nav flex-column nav-pills" id="v-pills-tab" role="tablist" aria-orientation="vertical">

                        {/* Step 1 */}
                        <div className="nav-link active" id="v-pills-home-tab" data-bs-toggle="pill" data-bs-target="#v-pills-home" role="tab" aria-selected="true">
                            <div className="vl-tab-icon-box">
                                <div className="workicon">
                                    <span className="icon">
                                        <img src="assets/img/icons/vl-work-icon1.1.svg" alt="" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h4 className="title pb-16">Your First Consultation</h4>
                                    <p className="para">
                                        A detailed consultation with Dr. Sabina Aggarwal to understand <br />
                                        your concerns, expectations, and oral health goals.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className="nav-link" id="v-pills-profile-tab" data-bs-toggle="pill" data-bs-target="#v-pills-profile" role="tab" aria-selected="false">
                            <div className="vl-tab-icon-box">
                                <div className="workicon">
                                    <span className="icon">
                                        <img src="assets/img/icons/vl-work-icon1.2.svg" alt="" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h4 className="title pb-16">Personalized Treatment Plan</h4>
                                    <p className="para">
                                        A customized treatment plan designed specifically for you, <br />
                                        clearly explained with all available options.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 3 */}
                        <div className="nav-link" id="v-pills-messages-tab" data-bs-toggle="pill" data-bs-target="#v-pills-messages" role="tab" aria-selected="false">
                            <div className="vl-tab-icon-box">
                                <div className="workicon">
                                    <span className="icon">
                                        <img src="assets/img/icons/vl-work-icon1.3.svg" alt="" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h4 className="title pb-16">Comfortable & Precise Treatment</h4>
                                    <p className="para">
                                        Advanced dental technology and gentle techniques ensure <br />
                                        safe, comfortable, and effective treatment.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Step 4 */}
                        <div className="nav-link" id="v-pills-settings-tab" data-bs-toggle="pill" data-bs-target="#v-pills-settings" role="tab" aria-selected="false">
                            <div className="vl-tab-icon-box">
                                <div className="workicon">
                                    <span className="icon">
                                        <img src="assets/img/icons/vl-work-icon1.4.svg" alt="" />
                                    </span>
                                </div>
                                <div className="content">
                                    <h4 className="title pb-16">Aftercare & Long-Term Support</h4>
                                    <p className="para">
                                        Ongoing guidance, follow-ups, and preventive care to <br />
                                        maintain your smile for years to come.
                                    </p>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Right Side Images */}
            <div className="col-lg-6 mb-30">
                <div className="vl-tab-content-block" data-aos="fade-left" data-aos-duration={800} data-aos-delay={300}>
                  
                    <div className="tab-content" id="v-pills-tabContent">
                        <div className="tab-pane fade show active" id="v-pills-home" role="tabpanel">
                            <div className="vl-tab-thumb reveal image-anime">
                                <img className="w-100 br-8" src="assets/img/portfolio/1.jpg" alt="" />
                            </div>
                        </div>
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
