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
                                <li className="active"><Link href="/teeth-whitening">Teeth Whitening</Link></li>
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
                        </div>
                    </div>

                    {/* RIGHT CONTENT AREA */}
                    <div className="col-lg-9 col-md-12">

                        {/* SERVICE IMAGE */}
                        <div className="service-image mb-30">
                            <img
                                src="/assets/img/service/teeth-whitening.jpg"
                                alt="Teeth Whitening Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Teeth Whitening</h2>

                            <p>
                                Teeth whitening is a safe and effective cosmetic dental procedure designed to enhance
                                the brightness of your smile by reducing stains and discoloration. Over time, factors
                                such as food habits, beverages like tea and coffee, smoking, aging, and poor oral
                                hygiene can cause teeth to lose their natural whiteness.
                            </p>

                            <p>
                                Professional teeth whitening treatments provide significantly better and longer-lasting
                                results compared to over-the-counter products. Under controlled clinical conditions,
                                whitening agents are applied carefully to lighten the teeth while protecting the gums
                                and surrounding oral tissues.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, teeth whitening procedures are performed using advanced
                                techniques and clinically approved materials to deliver visible results in a safe and
                                comfortable manner. Each treatment is customized based on the condition of your teeth
                                and your desired level of whitening.
                            </p>

                            <p>
                                All teeth whitening treatments are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring precise application, minimal sensitivity,
                                and predictable outcomes. Her expertise helps achieve a brighter smile without
                                compromising tooth health.
                            </p>

                            <h4>Benefits of Professional Teeth Whitening</h4>
                            <ul>
                                <li>Noticeably brighter and more confident smile</li>
                                <li>Safe and controlled whitening process</li>
                                <li>Removes deep stains and discoloration</li>
                                <li>Quick results under professional supervision</li>
                                <li>Customized treatment based on individual needs</li>
                                <li>Enhances overall facial aesthetics</li>
                            </ul>

                            <h4>Teeth Whitening Procedure</h4>
                            <p>
                                The procedure begins with an oral examination to ensure teeth and gums are healthy.
                                A protective barrier is placed to safeguard the gums, followed by the application of
                                a professional-grade whitening agent. Depending on the method used, the whitening
                                agent may be activated using specialized light or laser technology.
                            </p>

                            <p>
                                The entire procedure is comfortable and typically completed within a single visit.
                                Post-treatment instructions are provided to help maintain results and minimize
                                sensitivity.
                            </p>

                            <h4>Who is Suitable for Teeth Whitening?</h4>
                            <p>
                                Teeth whitening is suitable for individuals with healthy teeth and gums who wish to
                                improve the appearance of their smile. It is especially effective for stains caused
                                by food, beverages, smoking, or natural aging.
                            </p>

                            <p>
                                After a thorough evaluation,
                                <strong> Dr. Sabina Aggarwal</strong> will determine the most appropriate whitening
                                method and guide you on maintaining long-lasting results.
                            </p>
                        </div>



                    </div>
                </div>
            </div>
        </section>
    );
}
