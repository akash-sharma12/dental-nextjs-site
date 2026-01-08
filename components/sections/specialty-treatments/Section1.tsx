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
                                <li className="active"><Link href="/specialty-treatments">Specialty Treatments</Link></li>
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
                                src="/assets/img/service/specialty-treatments.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Specialty Dental Treatments</h2>

                            <p>
                                Specialty dental treatments are advanced procedures designed to manage complex oral
                                health conditions that require expertise beyond routine dental care. These treatments
                                focus on addressing challenging dental problems with precision, advanced techniques,
                                and individualized care plans.
                            </p>

                            <p>
                                Such treatments often involve a combination of restorative, surgical, cosmetic, and
                                preventive approaches to ensure comprehensive management of the condition. The goal
                                is not only to treat the immediate problem but also to restore long-term oral health,
                                function, and aesthetics.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, specialty dental treatments are carried out using modern
                                diagnostic tools, evidence-based protocols, and advanced technology. Each case is
                                carefully evaluated to determine the most effective and minimally invasive treatment
                                approach.
                            </p>

                            <p>
                                All specialty dental procedures are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, who brings extensive clinical expertise and a
                                meticulous approach to managing complex dental cases. Her focus on patient comfort
                                and safety ensures predictable outcomes and long-term success.
                            </p>

                            <h4>Conditions Managed Under Specialty Dental Treatments</h4>
                            <ul>
                                <li>Complex dental infections and abscesses</li>
                                <li>Non-healing or recurrent oral lesions</li>
                                <li>Advanced tooth wear and structural damage</li>
                                <li>Temporomandibular joint (TMJ) related concerns</li>
                                <li>Restricted mouth opening and jaw disorders</li>
                                <li>Patients requiring multidisciplinary dental care</li>
                            </ul>

                            <h4>Approach to Specialty Dental Care</h4>
                            <p>
                                The treatment process begins with a comprehensive clinical examination supported by
                                radiographic and diagnostic investigations when required. Based on the findings, a
                                customized treatment plan is developed to address the specific needs of the patient.
                            </p>

                            <p>
                                Depending on the condition, treatment may involve advanced restorative procedures,
                                surgical intervention, laser-assisted therapies, or coordinated care with other dental
                                and medical specialists. Every step is carefully planned to ensure precision, safety,
                                and optimal healing.
                            </p>

                            <h4>Who Can Benefit from Specialty Dental Treatments?</h4>
                            <p>
                                Specialty dental treatments are recommended for patients with complex or long-standing
                                dental issues that have not responded to routine care. They are also suitable for
                                patients seeking advanced solutions for functional or aesthetic dental concerns.
                            </p>

                            <p>
                                After a thorough evaluation,
                                <strong> Dr. Sabina Aggarwal</strong> will guide you through the available treatment
                                options and recommend the most appropriate plan tailored to your oral health condition
                                and overall well-being.
                            </p>
                        </div>



                    </div>
                </div>
            </div>
        </section>
    );
}
