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
                                <li className="active"><Link href="/dental-implants">Single or Full-Mouth Implants</Link></li>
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
                                src="/assets/img/service/dental-implants.jpg"
                                alt="Dental Implants Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Single & Full Mouth Dental Implants</h2>

                            <p>
                                Dental implants are a permanent and advanced solution for replacing missing teeth, restoring both function and appearance. Single tooth implants replace an individual missing tooth, while full mouth dental implants are designed for patients who have lost multiple teeth or require complete smile rehabilitation.
                            </p>

                            <p>
                                Implants consist of a biocompatible titanium post that is placed into the jawbone, acting as an artificial tooth root. Over time, the implant integrates with the bone, providing a strong and stable foundation for crowns, bridges, or full-arch prosthetic teeth that look, feel, and function like natural teeth.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, dental implant treatments are planned with advanced diagnostic tools, including digital imaging and detailed treatment mapping. Precision-driven techniques are used to ensure optimal implant placement, long-term stability, and natural-looking results while preserving surrounding bone and gum health.
                            </p>

                            <p>
                                All implant procedures are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring the highest standards of surgical accuracy, safety, and patient comfort. Her expertise and meticulous approach help deliver predictable outcomes and long-lasting restorations.
                            </p>

                            <h4>Benefits of Single & Full Mouth Dental Implants</h4>
                            <ul>
                                <li>Permanent and stable replacement for missing teeth</li>
                                <li>Restores natural chewing ability and speech</li>
                                <li>Prevents bone loss and preserves facial structure</li>
                                <li>Natural-looking and aesthetically pleasing results</li>
                                <li>No damage to adjacent healthy teeth</li>
                                <li>Improves confidence and overall oral health</li>
                            </ul>

                            <h4>Procedure for Dental Implants</h4>
                            <p>
                                The implant process begins with a comprehensive evaluation of oral health, bone quality, and medical history. The implant is surgically placed into the jawbone, followed by a healing phase that allows proper integration. Once healed, a custom-designed crown or prosthetic restoration is attached to complete the treatment.
                            </p>

                            <h4>Who Needs Dental Implants?</h4>
                            <p>
                                Dental implants are suitable for patients with one or more missing teeth, unstable dentures, or those seeking a permanent alternative to bridges or removable prosthetics. Full mouth implants are ideal for patients with extensive tooth loss who desire a fixed and long-term solution.
                            </p>

                            <p>
                                After a thorough assessment,
                                <strong> Dr. Sabina Aggarwal</strong> will recommend the most appropriate implant option—single tooth, multiple implants, or full mouth rehabilitation—and create a personalized treatment plan tailored to your oral health needs and lifestyle.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
