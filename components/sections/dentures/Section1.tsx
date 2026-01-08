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
                                <li className="active"><Link href="/dentures">Partial & Complete Dentures</Link></li>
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
                                src="/assets/img/service/dentures.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Dentures</h2>

                            <p>
                                Dentures are removable dental prosthetics designed to replace missing teeth and restore proper function, appearance, and smile aesthetics. They help patients chew, speak, and smile confidently while maintaining facial structure.
                            </p>

                            <p>
                                Unlike permanent restorations like implants or bridges, dentures are removable and can replace multiple missing teeth at once. They are custom-made to fit comfortably and naturally in the mouth, providing both functional and cosmetic benefits.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, dentures are crafted using high-quality materials and advanced techniques to ensure precise fit, comfort, and natural appearance. The process is tailored to each patient’s oral structure for optimal results.
                            </p>

                            <p>
                                All denture procedures are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring safe, effective, and aesthetically pleasing outcomes. Her expertise ensures patients regain proper function and a confident, natural-looking smile.
                            </p>

                            <h4>Benefits of Dentures</h4>
                            <ul>
                                <li>Replaces missing teeth effectively</li>
                                <li>Restores chewing and speaking abilities</li>
                                <li>Maintains facial structure and aesthetics</li>
                                <li>Improves smile confidence</li>
                                <li>Custom-made for comfort and natural appearance</li>
                                <li>Removable and easy to maintain</li>
                            </ul>

                            <h4>Procedure for Dentures</h4>
                            <p>
                                The procedure begins with a thorough oral examination and impressions of the mouth. Dentures are then designed and fabricated to fit comfortably and align properly with existing teeth. Adjustments are made for optimal comfort and function before final placement.
                            </p>

                            <h4>Who Needs Dentures?</h4>
                            <p>
                                Dentures are recommended for patients with multiple missing teeth or those seeking a removable solution for tooth replacement. They are suitable for restoring oral function and improving smile aesthetics, particularly for those unable to undergo permanent restorations.
                            </p>

                            <p>
                                After evaluating your oral condition,
                                <strong> Dr. Sabina Aggarwal</strong> will create a personalized denture plan and provide guidance on proper care and maintenance to ensure long-lasting comfort and functionality.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
