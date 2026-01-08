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
                                <li className="active"><Link href="/crowns-bridges">Crowns & Bridges</Link></li>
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
                                src="/assets/img/service/crowns-bridges.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Crowns & Bridges</h2>

                            <p>
                                Crowns & Bridges are restorative dental treatments designed to strengthen damaged teeth, replace missing teeth, and restore natural function and aesthetics. They help patients maintain proper bite alignment and a confident smile.
                            </p>

                            <p>
                                Unlike regular fillings, crowns fully cover a weakened or decayed tooth, while bridges fill the gap left by one or more missing teeth using adjacent teeth as support. Both options are durable, long-lasting, and designed to blend seamlessly with natural teeth.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, crowns and bridges are custom-made using high-quality materials for optimal strength, comfort, and aesthetics. The procedure ensures precise fitting and natural appearance for a lasting smile.
                            </p>

                            <p>
                                All crowns and bridges procedures are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring safe, effective, and aesthetically pleasing results. Her expertise in restorative dentistry guarantees functional and beautiful outcomes.
                            </p>

                            <h4>Benefits of Crowns & Bridges</h4>
                            <ul>
                                <li>Restores damaged or decayed teeth</li>
                                <li>Replaces missing teeth effectively</li>
                                <li>Maintains proper bite and jaw alignment</li>
                                <li>Improves appearance and smile aesthetics</li>
                                <li>Durable and long-lasting solution</li>
                                <li>Enhances overall oral health</li>
                            </ul>

                            <h4>Procedure for Crowns & Bridges</h4>
                            <p>
                                The procedure begins with a detailed examination and preparation of the affected teeth. Impressions are taken to create custom-made crowns or bridges. Temporary restorations may be placed during the fabrication process, followed by permanent placement with precision to ensure proper fit and comfort.
                            </p>

                            <h4>Who Needs Crowns & Bridges?</h4>
                            <p>
                                Crowns are recommended for teeth that are broken, severely decayed, or weakened, while bridges are suitable for patients with one or more missing teeth. Both treatments are ideal for restoring function, preventing further dental issues, and improving aesthetics.
                            </p>

                            <p>
                                After evaluating your dental condition,
                                <strong> Dr. Sabina Aggarwal</strong> will design a personalized restorative plan and guide you on care to ensure long-lasting crowns and bridges for a healthy, confident smile.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
