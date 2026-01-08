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
                                <li className="active">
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
                                <li><Link href="/dental-mouth-guards">Dental & Sports Mouth Guards Fabrication</Link></li>
                            </ul>
                        </div>
                    </div>

                    {/* RIGHT CONTENT AREA */}
                    <div className="col-lg-9 col-md-12">

                        {/* SERVICE IMAGE */}
                        <div className="service-image mb-30">
                            <img
                                src="/assets/img/service/1.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Tooth Colored Fillings</h2>

                            <p>
                                Tooth colored fillings, commonly referred to as composite resin fillings, are a modern
                                and highly aesthetic dental solution used to restore teeth affected by decay, fractures,
                                or minor structural damage. Unlike traditional silver fillings, tooth colored fillings
                                are designed to blend seamlessly with the natural color of your teeth, making them
                                virtually invisible when you smile or speak.
                            </p>

                            <p>
                                These fillings not only improve the appearance of your teeth but also help in restoring
                                their original strength and function. By bonding directly to the tooth structure,
                                composite fillings provide added support and help prevent further damage or cracking.
                                This makes them an excellent choice for both front and back teeth.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, the procedure for tooth colored fillings is carried out using
                                advanced adhesive techniques and high-quality dental materials. Each filling is carefully
                                sculpted and polished to ensure a comfortable bite, smooth surface, and long-lasting
                                durability. The goal is to preserve as much of your natural tooth as possible while
                                delivering a strong and natural-looking result.
                            </p>

                            <p>
                                All treatments are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, who brings extensive clinical experience and
                                attention to detail to every procedure. Her patient-focused approach ensures minimal
                                discomfort, precise results, and a positive dental experience for patients of all ages.
                            </p>

                            <h4>Benefits of Tooth Colored Fillings</h4>
                            <ul>
                                <li>Matches the natural color of your teeth for a seamless appearance</li>
                                <li>Strong bonding to the tooth structure for added support</li>
                                <li>Mercury-free and biocompatible, making them a safer option</li>
                                <li>Requires minimal removal of healthy tooth structure</li>
                                <li>Durable and resistant to everyday chewing forces</li>
                                <li>Ideal for both front and back teeth</li>
                            </ul>

                            <h4>Procedure for Tooth Colored Fillings</h4>
                            <p>
                                The procedure typically begins with a thorough dental examination to assess the extent
                                of decay or damage. The affected area is gently cleaned, after which the composite
                                material is applied in layers and hardened using a specialized curing light. Once the
                                filling is shaped to match your natural tooth contour, it is polished for a smooth and
                                natural finish.
                            </p>

                            <h4>Who Needs Tooth Colored Fillings?</h4>
                            <p>
                                Tooth colored fillings are recommended for patients with cavities, chipped or cracked
                                teeth, worn enamel, or those seeking replacement of old metal fillings. They are also
                                suitable for patients who prefer a more aesthetic and natural-looking dental solution.
                            </p>

                            <p>
                                After a detailed evaluation of your oral health,
                                <strong> Dr. Sabina Aggarwal</strong> will recommend a personalized treatment plan that
                                best suits your dental condition, functional needs, and cosmetic expectations.
                            </p>
                        </div>


                    </div>
                </div>
            </div>
        </section>
    );
}
