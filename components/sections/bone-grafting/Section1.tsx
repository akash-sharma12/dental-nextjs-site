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
                                <li className="active"><Link href="/bone-grafting">Bone Grafting</Link></li>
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
                                src="/assets/img/service/bone-grafting.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Bone Grafting</h2>

                            <p>
                                Bone grafting is a specialized dental procedure used to restore and rebuild jawbone that has been lost due to missing teeth, gum disease, trauma, or long-standing infections. Adequate bone volume is essential for maintaining facial structure and for supporting advanced treatments such as dental implants.
                            </p>

                            <p>
                                The procedure involves placing biocompatible graft material in areas where bone has deteriorated. Over time, this graft material integrates with the existing bone, stimulating natural bone regeneration and creating a strong, stable foundation for future dental restorations.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, bone grafting procedures are carefully planned using advanced diagnostic imaging to assess bone quality and volume. Modern techniques and high-quality graft materials are used to ensure safe healing, predictable bone growth, and long-term success of subsequent treatments.
                            </p>

                            <p>
                                All bone grafting procedures are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, who emphasizes precision, patient comfort, and meticulous surgical care. Her expertise ensures minimal discomfort, optimal healing, and reliable clinical outcomes.
                            </p>

                            <h4>Benefits of Bone Grafting</h4>
                            <ul>
                                <li>Restores lost jawbone and facial support</li>
                                <li>Creates a stable foundation for dental implants</li>
                                <li>Prevents further bone deterioration</li>
                                <li>Improves long-term oral health and function</li>
                                <li>Enhances the success rate of implant treatments</li>
                                <li>Maintains natural facial contours</li>
                            </ul>

                            <h4>Procedure for Bone Grafting</h4>
                            <p>
                                The process begins with a detailed clinical and radiographic evaluation. The graft material is placed precisely in the deficient bone area and secured to promote healing. Over the following months, the graft integrates with natural bone, strengthening the jaw in preparation for implants or other restorative procedures.
                            </p>

                            <h4>Who Needs Bone Grafting?</h4>
                            <p>
                                Bone grafting is recommended for patients with insufficient jawbone volume due to tooth loss, advanced gum disease, prolonged denture use, or trauma. It is commonly performed before or alongside dental implant treatment to ensure long-term stability and success.
                            </p>

                            <p>
                                After a comprehensive assessment,
                                <strong> Dr. Sabina Aggarwal</strong> will determine whether bone grafting is necessary and design a personalized treatment plan to restore bone health and support future dental procedures.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
