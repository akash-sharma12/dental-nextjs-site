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
                                <li className="active"><Link href="/root-canal-retreatment">Re-treatment of Root Canals</Link></li>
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
                                src="/assets/img/service/root-canal-retreatment.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Root Canal Re-Treatment</h2>

                            <p>
                                Root canal re-treatment is a specialized dental procedure performed when a previously treated root canal tooth develops reinfection or fails to heal properly. This may occur due to hidden canals, new decay, delayed crown placement, or breakdown of the original filling material.
                            </p>

                            <p>
                                Re-treatment involves carefully reopening the tooth to remove old filling materials, thoroughly cleaning and disinfecting the root canals, and sealing them again to eliminate infection. This procedure aims to save the natural tooth and prevent the need for extraction.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, root canal re-treatment is carried out using advanced magnification, digital imaging, and precision techniques to identify complex canal anatomy and residual infection. Special care is taken to ensure complete disinfection and long-term success.
                            </p>

                            <p>
                                All root canal re-treatments are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, who brings expertise in managing complex endodontic cases. Her careful and methodical approach ensures patient comfort, safety, and predictable outcomes.
                            </p>

                            <h4>Benefits of Root Canal Re-Treatment</h4>
                            <ul>
                                <li>Eliminates persistent or recurring infection</li>
                                <li>Preserves the natural tooth structure</li>
                                <li>Relieves pain, swelling, and discomfort</li>
                                <li>Prevents tooth extraction and tooth loss</li>
                                <li>Improves long-term oral health</li>
                                <li>Restores tooth function and stability</li>
                            </ul>

                            <h4>Procedure for Root Canal Re-Treatment</h4>
                            <p>
                                The procedure begins with detailed diagnostic evaluation, including X-rays or advanced imaging. The existing crown or filling is removed if necessary, followed by removal of old root canal material. The canals are then cleaned, disinfected, and resealed before placing a new restoration to protect the tooth.
                            </p>

                            <h4>Who Needs Root Canal Re-Treatment?</h4>
                            <p>
                                Root canal re-treatment is recommended for patients experiencing pain, infection, or swelling in a tooth that has previously undergone root canal therapy. It may also be advised when X-rays reveal unresolved infection or complications in a previously treated tooth.
                            </p>

                            <p>
                                After a comprehensive evaluation,
                                <strong> Dr. Sabina Aggarwal</strong> will determine whether re-treatment is the best option and design a personalized treatment plan focused on preserving the tooth and restoring oral health.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
