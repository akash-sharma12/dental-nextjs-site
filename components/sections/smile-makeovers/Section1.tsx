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
                                <li className="active"><Link href="/smile-makeovers">Smile Makeovers</Link></li>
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
                                src="/assets/img/service/smile-makeovers.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Smile Makeovers</h2>

                            <p>
                                A smile makeover is a comprehensive dental treatment approach designed to enhance the overall appearance of your smile by addressing multiple cosmetic and functional concerns at once. It combines advanced aesthetic dentistry techniques to improve the color, shape, alignment, and proportion of teeth, creating a naturally beautiful and confident smile.
                            </p>

                            <p>
                                Smile makeovers are highly personalized and may include procedures such as teeth whitening, veneers, crowns, bonding, gum reshaping, and alignment corrections. Each treatment plan is carefully crafted based on facial features, lip movement, tooth structure, and individual aesthetic goals, ensuring results that look natural and harmonious.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, smile makeovers are planned using modern diagnostic tools and smile design principles. Every detail—from tooth shade selection to symmetry and balance—is thoughtfully considered to deliver long-lasting, functional, and visually appealing results while preserving natural tooth structure whenever possible.
                            </p>

                            <p>
                                All smile makeover treatments are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, whose expertise in cosmetic dentistry and artistic precision ensures exceptional outcomes. Her patient-focused approach emphasizes comfort, clear communication, and realistic expectations throughout the transformation journey.
                            </p>

                            <h4>Benefits of Smile Makeovers</h4>
                            <ul>
                                <li>Enhances overall facial aesthetics and smile confidence</li>
                                <li>Corrects discoloration, gaps, chips, and misaligned teeth</li>
                                <li>Customized treatment plans for natural-looking results</li>
                                <li>Improves both appearance and oral function</li>
                                <li>Uses advanced cosmetic and restorative techniques</li>
                                <li>Boosts self-esteem and social confidence</li>
                            </ul>

                            <h4>Procedure for Smile Makeovers</h4>
                            <p>
                                The process begins with a detailed consultation and smile analysis, including digital imaging and diagnostic evaluations. Based on your goals and dental condition, a customized treatment plan is created. The procedures are carried out in a planned sequence to ensure optimal aesthetics, comfort, and durability, followed by final polishing and refinement.
                            </p>

                            <h4>Who Can Benefit from a Smile Makeover?</h4>
                            <p>
                                Smile makeovers are ideal for individuals with stained or discolored teeth, gaps, uneven tooth shapes, worn enamel, chipped teeth, or those unhappy with their overall smile appearance. It is also suitable for patients seeking a complete aesthetic transformation with long-term results.
                            </p>

                            <p>
                                After a comprehensive evaluation,
                                <strong> Dr. Sabina Aggarwal</strong> will recommend a personalized smile makeover plan tailored to your dental health, facial features, and cosmetic expectations.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
