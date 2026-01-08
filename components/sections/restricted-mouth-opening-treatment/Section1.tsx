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
                                <li><Link href="/scaling">Scaling</Link></li>
                                <li><Link href="/gummy-smile-treatment">Treatment for Gummy Smile</Link></li>
                                <li><Link href="/gum-depigmentation">Depigmentation of Gums</Link></li>
                                <li><Link href="/laser-gum-treatment">Laser Treatment for Gums</Link></li>
                                <li className="active"><Link href="/restricted-mouth-opening-treatment">Restricted Mouth Opening Treatment</Link></li>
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
                                src="/assets/img/service/restricted-mouth-opening-treatment.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Restricted Mouth Opening Treatment</h2>

                            <p>
                                Restricted Mouth Opening Treatment addresses conditions where patients are unable to fully open their mouth due to trauma, muscle dysfunction, joint disorders, or scar tissue. The goal is to restore normal jaw mobility and improve oral function.
                            </p>

                            <p>
                                Unlike routine dental treatments, this procedure focuses on diagnosing the underlying cause of limited mouth opening and providing targeted therapy. Treatment may include physiotherapy, minor surgical interventions, or guided exercises to improve flexibility and function.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, restricted mouth opening treatments are performed with precision, combining modern techniques and patient-specific care. The approach ensures safe, effective improvement in jaw mobility while minimizing discomfort.
                            </p>

                            <p>
                                All procedures for restricted mouth opening are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring accurate diagnosis, personalized treatment, and optimal functional outcomes. Her expertise helps patients regain normal oral function and comfort.
                            </p>

                            <h4>Benefits of Restricted Mouth Opening Treatment</h4>
                            <ul>
                                <li>Restores normal jaw mobility</li>
                                <li>Improves oral function for eating and speaking</li>
                                <li>Reduces pain and discomfort in the jaw</li>
                                <li>Addresses underlying causes like muscle or joint disorders</li>
                                <li>Minimally invasive treatment options</li>
                                <li>Enhances overall oral health and quality of life</li>
                            </ul>

                            <h4>Procedure for Restricted Mouth Opening Treatment</h4>
                            <p>
                                The procedure begins with a thorough evaluation of the jaw, muscles, and joints. Based on the diagnosis, treatment may include guided exercises, physiotherapy, or minor surgical intervention to release scar tissue or correct structural issues. Each step is designed to improve mouth opening gradually and safely.
                            </p>

                            <h4>Who Needs Restricted Mouth Opening Treatment?</h4>
                            <p>
                                This treatment is recommended for patients experiencing difficulty opening their mouth due to trauma, temporomandibular joint disorders, oral scarring, or muscle dysfunction. It is suitable for those seeking to regain proper oral function and comfort.
                            </p>

                            <p>
                                After assessing your jaw condition,
                                <strong> Dr. Sabina Aggarwal</strong> will create a customized treatment plan and provide guidance on exercises and care to ensure effective improvement and long-term oral health.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
