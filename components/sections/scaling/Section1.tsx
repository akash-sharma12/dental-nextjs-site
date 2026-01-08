import Link from "next/link";

export default function Section1() {
    return (
        <section className="vl-service-details pt-100 pb-70">
            <div className="container">
                <div className="row">

                    {/* LEFT SIDEBAR – SERVICE NAVIGATION */}
                    <div className="col-lg-3 col-md-12 mb-30">
                        <div className="service-sidebar">
                            <h4 className="sidebar-title">Our Services</h4>
                            <ul className="service-list">
                                <li>
                                    <Link href="/tooth-colored-fillings">Tooth Colored Fillings</Link>
                                </li>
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
                                <li className="active"><Link href="/scaling">Scaling</Link></li>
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
                        </div>
                    </div>

                    {/* RIGHT CONTENT AREA */}
                    <div className="col-lg-9 col-md-12">

                        {/* SERVICE IMAGE */}
                        <div className="service-image mb-30">
                            <img
                                src="/assets/img/service/scaling.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Scaling (Professional Teeth Cleaning)</h2>

                            <p>
                                Scaling is a professional dental cleaning procedure designed to remove plaque, tartar, and bacterial deposits from the teeth and along the gum line. It plays a vital role in maintaining oral hygiene and preventing gum disease, tooth decay, and bad breath.
                            </p>

                            <p>
                                Unlike regular brushing and flossing, scaling targets hardened deposits that cannot be removed at home. The procedure helps restore gum health, reduce inflammation, and prevent progression of gingivitis and periodontal disease when performed at regular intervals.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, scaling is performed using advanced ultrasonic and manual instruments to ensure thorough yet gentle cleaning. Special care is taken to minimize discomfort while effectively removing harmful deposits and polishing the teeth for a clean and smooth finish.
                            </p>

                            <p>
                                All scaling procedures are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring safe, hygienic, and comfortable treatment. Her focus on preventive care helps patients maintain long-term oral health and avoid complex dental issues.
                            </p>

                            <h4>Benefits of Scaling</h4>
                            <ul>
                                <li>Removes plaque and tartar buildup</li>
                                <li>Prevents and treats gum disease</li>
                                <li>Reduces gum inflammation and bleeding</li>
                                <li>Helps eliminate bad breath</li>
                                <li>Improves overall oral hygiene</li>
                                <li>Maintains healthy gums and teeth</li>
                            </ul>

                            <h4>Procedure for Scaling</h4>
                            <p>
                                The procedure begins with an oral examination to assess plaque buildup and gum health. Ultrasonic and hand instruments are used to clean above and below the gum line. In some cases, polishing is done after scaling to smooth the tooth surface and reduce future plaque accumulation.
                            </p>

                            <h4>Who Needs Scaling?</h4>
                            <p>
                                Scaling is recommended for patients with visible tartar, bleeding gums, bad breath, or signs of gum disease. It is also advised as a routine preventive measure, typically every six months, to maintain healthy teeth and gums.
                            </p>

                            <p>
                                After evaluating your oral health,
                                <strong> Dr. Sabina Aggarwal</strong> will recommend an appropriate cleaning schedule and provide guidance on maintaining oral hygiene at home for long-lasting results.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
