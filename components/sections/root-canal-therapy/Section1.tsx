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
                                <li className="active"><Link href="/root-canal-therapy">Root Canal Therapy</Link></li>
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
                                src="/assets/img/service/root-canal-therapy.jpg"
                                alt="Root Canal Therapy Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Root Canal Therapy</h2>

                            <p>
                                Root canal therapy is an advanced dental procedure used to treat infection or damage within the inner pulp of a tooth. This treatment is essential for relieving pain, eliminating infection, and saving a tooth that would otherwise require extraction due to deep decay or trauma.
                            </p>

                            <p>
                                During a root canal procedure, the infected or inflamed pulp tissue is carefully removed, and the inner canals of the tooth are thoroughly cleaned and disinfected. The canals are then sealed with biocompatible materials to prevent reinfection, restoring the tooth’s strength and function.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, root canal therapy is performed using modern equipment, precision techniques, and advanced imaging to ensure accuracy and patient comfort. The focus is on pain-free treatment, thorough disinfection, and long-lasting results that preserve the natural tooth.
                            </p>

                            <p>
                                All root canal treatments are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring meticulous care, gentle handling, and strict adherence to safety protocols. Her expertise allows for efficient treatment while minimizing discomfort and recovery time.
                            </p>

                            <h4>Benefits of Root Canal Therapy</h4>
                            <ul>
                                <li>Relieves tooth pain and sensitivity</li>
                                <li>Eliminates infection and prevents its spread</li>
                                <li>Preserves the natural tooth structure</li>
                                <li>Restores normal chewing and function</li>
                                <li>Prevents the need for tooth extraction</li>
                                <li>Long-lasting and cost-effective solution</li>
                            </ul>

                            <h4>Procedure for Root Canal Therapy</h4>
                            <p>
                                The procedure begins with a detailed examination and X-rays to assess the extent of infection. Local anesthesia is administered for comfort, after which the infected pulp is removed and the canals are cleaned, shaped, and sealed. In most cases, a dental crown is recommended to protect the treated tooth and restore full strength.
                            </p>

                            <h4>Who Needs Root Canal Therapy?</h4>
                            <p>
                                Root canal therapy is recommended for patients experiencing severe tooth pain, prolonged sensitivity, swelling, abscess formation, or deep decay affecting the tooth pulp. It is also indicated for teeth damaged by trauma or cracks that expose the inner nerve tissue.
                            </p>

                            <p>
                                After a thorough diagnosis,
                                <strong> Dr. Sabina Aggarwal</strong> will determine the need for root canal therapy and create a personalized treatment plan focused on pain relief, infection control, and long-term tooth preservation.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
