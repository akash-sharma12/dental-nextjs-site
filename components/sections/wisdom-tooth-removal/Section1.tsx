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
                                <li className="active"><Link href="/wisdom-tooth-removal">Wisdom Tooth Removal</Link></li>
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
                                src="/assets/img/service/wisdom-tooth-removal.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Wisdom Tooth Removal</h2>

                            <p>
                                Wisdom Tooth Removal is a surgical procedure to extract impacted, misaligned, or problematic third molars. Removing these teeth can prevent pain, infection, crowding, and damage to adjacent teeth, ensuring long-term oral health.
                            </p>

                            <p>
                                Unlike routine extractions, wisdom teeth often require careful evaluation and precision due to their position at the back of the mouth and potential complications. Advanced techniques ensure safe and comfortable removal with minimal trauma.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, wisdom tooth removal is performed using modern surgical techniques, with local anesthesia or sedation as needed for patient comfort. The procedure is designed to minimize discomfort, swelling, and recovery time.
                            </p>

                            <p>
                                All wisdom tooth extractions are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring safe, precise, and effective treatment. Her expertise guarantees optimal healing and prevents future dental complications.
                            </p>

                            <h4>Benefits of Wisdom Tooth Removal</h4>
                            <ul>
                                <li>Prevents pain and discomfort caused by impacted teeth</li>
                                <li>Reduces risk of infection and gum disease</li>
                                <li>Prevents crowding and misalignment of adjacent teeth</li>
                                <li>Minimally invasive with precise surgical techniques</li>
                                <li>Promotes long-term oral health</li>
                                <li>Speeds recovery with proper post-operative care</li>
                            </ul>

                            <h4>Procedure for Wisdom Tooth Removal</h4>
                            <p>
                                The procedure begins with a thorough examination and imaging to assess the position of the wisdom teeth. Local anesthesia or sedation is administered, followed by careful extraction. Post-operative instructions are provided to ensure proper healing and minimize complications.
                            </p>

                            <h4>Who Needs Wisdom Tooth Removal?</h4>
                            <p>
                                Wisdom tooth removal is recommended for patients experiencing pain, infection, swelling, misalignment, or recurrent gum problems caused by third molars. Early intervention prevents complications and maintains overall oral health.
                            </p>

                            <p>
                                After evaluating your oral condition,
                                <strong> Dr. Sabina Aggarwal</strong> will create a personalized extraction plan and provide guidance on recovery and care for a smooth healing process.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
