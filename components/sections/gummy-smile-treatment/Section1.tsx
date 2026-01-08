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
                                <li className="active"><Link href="/gummy-smile-treatment">Treatment for Gummy Smile</Link></li>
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
                                src="/assets/img/service/gummy-smile-treatment.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Gummy Smile Treatment</h2>

                            <p>
                                Gummy Smile Treatment is a specialized dental procedure aimed at correcting an excessive display of gums while smiling. A balanced smile not only enhances facial aesthetics but also boosts confidence and overall appearance.
                            </p>

                            <p>
                                Unlike standard cosmetic procedures, gummy smile treatment focuses on adjusting gum levels, lip position, or tooth length to achieve a harmonious smile. The treatment can involve minimally invasive techniques, laser therapy, or a combination of dental interventions depending on the cause of the gummy smile.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, gummy smile treatments are performed with precision using advanced dental technology. Special care is taken to ensure natural-looking results while maintaining patient comfort throughout the procedure.
                            </p>

                            <p>
                                All gummy smile procedures are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring safe, effective, and aesthetically pleasing outcomes. Her expertise in cosmetic dentistry helps patients achieve confident and radiant smiles.
                            </p>

                            <h4>Benefits of Gummy Smile Treatment</h4>
                            <ul>
                                <li>Enhances smile aesthetics</li>
                                <li>Corrects excessive gum display</li>
                                <li>Improves facial harmony and balance</li>
                                <li>Boosts self-confidence</li>
                                <li>Minimally invasive with quick recovery</li>
                                <li>Long-lasting, natural-looking results</li>
                            </ul>

                            <h4>Procedure for Gummy Smile Treatment</h4>
                            <p>
                                The procedure begins with a thorough examination of teeth, gums, and lip position. Depending on the diagnosis, treatments may include gum contouring with laser, surgical adjustments, or orthodontic interventions. Each step is tailored to achieve a balanced and symmetrical smile.
                            </p>

                            <h4>Who Needs Gummy Smile Treatment?</h4>
                            <p>
                                Gummy smile treatment is recommended for individuals who show excessive gum tissue while smiling, have uneven gum lines, or feel self-conscious about their smile. It is suitable for patients seeking cosmetic enhancement with long-term aesthetic benefits.
                            </p>

                            <p>
                                After assessing your smile and oral health,
                                <strong> Dr. Sabina Aggarwal</strong> will create a personalized treatment plan and guide you on post-treatment care to ensure optimal results and a confident smile.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
