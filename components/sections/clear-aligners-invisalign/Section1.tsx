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
                                <li className="active"><Link href="/clear-aligners-invisalign">Clear Aligners (Invisalign)</Link></li>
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
                                src="/assets/img/service/clear-aligners-invisalign.jpg"
                                alt="Clear Aligners Invisalign Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Clear Aligners (Invisalign)</h2>

                            <p>
                                Clear aligners, commonly known as Invisalign, are an advanced orthodontic solution designed to straighten teeth discreetly and comfortably. These transparent, removable aligners are custom-made to fit your teeth precisely and gradually guide them into proper alignment without the need for metal brackets or wires.
                            </p>

                            <p>
                                Invisalign aligners are virtually invisible, making them an ideal choice for adults and teenagers who want to improve their smile without affecting their appearance or lifestyle. They allow you to eat, brush, and floss normally, offering greater convenience and oral hygiene compared to traditional braces.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, clear aligner treatment is planned using advanced digital scanning and smile simulation technology. Each set of aligners is designed to deliver controlled tooth movement with predictable results, ensuring both comfort and effectiveness throughout the treatment journey.
                            </p>

                            <p>
                                All aligner treatments are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, who carefully monitors progress and makes necessary refinements to achieve optimal alignment. Her personalized approach ensures precise planning, minimal discomfort, and successful outcomes.
                            </p>

                            <h4>Benefits of Clear Aligners (Invisalign)</h4>
                            <ul>
                                <li>Virtually invisible and highly aesthetic</li>
                                <li>Removable for easy eating and oral hygiene</li>
                                <li>Comfortable with no metal wires or brackets</li>
                                <li>Custom-made using advanced digital technology</li>
                                <li>Predictable and controlled tooth movement</li>
                                <li>Suitable for mild to moderate alignment issues</li>
                            </ul>

                            <h4>Procedure for Clear Aligner Treatment</h4>
                            <p>
                                The process begins with a detailed orthodontic evaluation and digital scans of your teeth. A customized treatment plan is created, and a series of aligners is fabricated to gradually shift your teeth. Each aligner is worn for a specific duration and replaced as advised to achieve the desired alignment.
                            </p>

                            <h4>Who Needs Clear Aligners?</h4>
                            <p>
                                Clear aligners are ideal for patients with mild to moderate crooked teeth, spacing issues, or bite irregularities who prefer a discreet orthodontic solution. They are especially popular among working professionals and individuals seeking a flexible and comfortable treatment option.
                            </p>

                            <p>
                                After a thorough assessment,
                                <strong> Dr. Sabina Aggarwal</strong> will recommend whether Invisalign or another clear aligner system is suitable for your case and design a personalized treatment plan aligned with your smile goals and lifestyle.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
