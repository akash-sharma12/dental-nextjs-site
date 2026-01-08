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
                                <li><Link href="/restricted-mouth-opening-treatment">Restricted Mouth Opening Treatment</Link></li>
                                <li><Link href="/crowns-bridges">Crowns & Bridges</Link></li>
                                <li><Link href="/dentures">Partial & Complete Dentures</Link></li>
                                <li><Link href="/child-friendly-dental-care">Child-Friendly Checkups</Link></li>
                                <li><Link href="/habit-breaking-appliances">Habit-Breaking Appliances</Link></li>
                                <li><Link href="/wisdom-tooth-removal">Wisdom Tooth Removal</Link></li>
                                <li><Link href="/minor-oral-surgery">Minor Surgical Procedures</Link></li>
                                <li className="active"><Link href="/dental-mouth-guards">Dental & Sports Mouth Guards Fabrication</Link></li>
                            </ul>
                        </div>
                    </div>

                    {/* RIGHT CONTENT AREA */}
                    <div className="col-lg-9 col-md-12">

                        {/* SERVICE IMAGE */}
                        <div className="service-image mb-30">
                            <img
                                src="/assets/img/service/dental-mouth-guards.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Dental Mouth Guards</h2>

                            <p>
                                Dental Mouth Guards are custom-made protective devices designed to safeguard teeth, gums, and jaws from injury during sports, physical activities, or nighttime teeth grinding (bruxism). They help prevent dental trauma and maintain oral health.
                            </p>

                            <p>
                                Unlike over-the-counter guards, custom dental mouth guards are tailored to fit perfectly, providing maximum comfort, protection, and effectiveness. They distribute forces evenly to reduce the risk of tooth fractures, gum damage, and jaw injuries.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, dental mouth guards are fabricated using high-quality materials to ensure durability, precise fit, and optimal protection. Patients receive guidance on usage, care, and maintenance for long-lasting results.
                            </p>

                            <p>
                                All dental mouth guard treatments are personally supervised and provided by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring safe, effective, and comfortable protection for teeth and oral tissues. Her expertise guarantees that patients achieve maximum safety without compromising comfort.
                            </p>

                            <h4>Benefits of Dental Mouth Guards</h4>
                            <ul>
                                <li>Protects teeth and gums from injury during sports or physical activity</li>
                                <li>Prevents damage from teeth grinding (bruxism)</li>
                                <li>Reduces risk of jaw injuries and fractures</li>
                                <li>Custom-fitted for comfort and effectiveness</li>
                                <li>Durable and long-lasting protection</li>
                                <li>Supports overall oral health and safety</li>
                            </ul>

                            <h4>Procedure for Dental Mouth Guards</h4>
                            <p>
                                The procedure begins with a dental examination and impressions of the teeth. A custom mouth guard is then fabricated to fit snugly and comfortably. Patients are instructed on proper placement, usage, and maintenance to ensure maximum protection.
                            </p>

                            <h4>Who Needs Dental Mouth Guards?</h4>
                            <p>
                                Dental mouth guards are recommended for athletes, individuals involved in contact sports, or patients who grind their teeth at night. They are ideal for anyone seeking to protect their teeth and jaws from injury or excessive wear.
                            </p>

                            <p>
                                After evaluating your oral condition,
                                <strong> Dr. Sabina Aggarwal</strong> will design a personalized mouth guard plan and provide guidance on proper use and care for effective protection and long-term oral health.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
