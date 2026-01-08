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
                                <li className="active"><Link href="/habit-breaking-appliances">Habit-Breaking Appliances</Link></li>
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
                                src="/assets/img/service/habit-breaking-appliances.avif"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Habit Breaking Appliances</h2>

                            <p>
                                Habit Breaking Appliances are specialized dental devices designed to help children and adults overcome harmful oral habits such as thumb sucking, tongue thrusting, or nail biting. Correcting these habits early prevents dental misalignment and ensures proper oral development.
                            </p>

                            <p>
                                Unlike standard dental treatments, habit-breaking appliances focus on behavior modification through gentle, custom-made devices. They are non-invasive, safe, and tailored to the patient’s age and dental structure.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, habit-breaking appliances are crafted using high-quality materials and are carefully fitted for comfort and effectiveness. Patients receive guidance and monitoring to ensure successful habit correction.
                            </p>

                            <p>
                                All habit-breaking treatments are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring safe, effective, and long-lasting results. Her expertise in pediatric and preventive dentistry helps patients achieve proper oral function and healthy dental alignment.
                            </p>

                            <h4>Benefits of Habit Breaking Appliances</h4>
                            <ul>
                                <li>Corrects harmful oral habits</li>
                                <li>Prevents misalignment of teeth and jaws</li>
                                <li>Promotes proper oral development</li>
                                <li>Non-invasive and comfortable treatment</li>
                                <li>Supports long-term dental health</li>
                                <li>Encourages positive oral behavior</li>
                            </ul>

                            <h4>Procedure for Habit Breaking Appliances</h4>
                            <p>
                                The procedure begins with a thorough oral examination and assessment of the habit. A custom appliance is then designed to gently discourage the unwanted behavior. Regular follow-ups ensure proper usage, adjustment, and effective habit correction.
                            </p>

                            <h4>Who Needs Habit Breaking Appliances?</h4>
                            <p>
                                These appliances are recommended for children and adults exhibiting harmful oral habits such as thumb sucking, tongue thrusting, or prolonged pacifier use. Early intervention helps prevent dental misalignment and promotes healthy oral development.
                            </p>

                            <p>
                                After evaluating your oral condition,
                                <strong> Dr. Sabina Aggarwal</strong> will provide a personalized habit-breaking plan and guide you on appliance usage to ensure successful results and long-term oral health.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
