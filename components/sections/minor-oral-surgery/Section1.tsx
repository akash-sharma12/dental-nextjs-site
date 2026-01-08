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
                                <li className="active"><Link href="/minor-oral-surgery">Minor Surgical Procedures</Link></li>
                                <li><Link href="/dental-mouth-guards">Dental & Sports Mouth Guards Fabrication</Link></li>
                            </ul>
                        </div>
                    </div>

                    {/* RIGHT CONTENT AREA */}
                    <div className="col-lg-9 col-md-12">

                        {/* SERVICE IMAGE */}
                        <div className="service-image mb-30">
                            <img
                                src="/assets/img/service/minor-oral-surgery.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Minor Oral Surgery</h2>

                            <p>
                                Minor Oral Surgery includes a range of surgical procedures performed in the oral cavity to treat dental and soft tissue issues. These procedures are typically quick, safe, and help restore oral health and function.
                            </p>

                            <p>
                                Unlike routine dental treatments, minor oral surgery addresses conditions like tooth extractions, cyst removal, biopsy, soft tissue corrections, and other localized oral concerns. The focus is on precise, minimally invasive treatment for optimal recovery.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, minor oral surgeries are carried out using modern surgical techniques, local anesthesia, and advanced sterilization protocols to ensure patient comfort and safety throughout the procedure.
                            </p>

                            <p>
                                All minor oral surgical procedures are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring precise execution, minimal discomfort, and excellent outcomes. Her expertise guarantees functional and aesthetic results with a smooth recovery.
                            </p>

                            <h4>Benefits of Minor Oral Surgery</h4>
                            <ul>
                                <li>Effective treatment for localized dental and soft tissue issues</li>
                                <li>Minimally invasive with faster healing</li>
                                <li>Reduces risk of infection and complications</li>
                                <li>Restores oral function and comfort</li>
                                <li>Performed with precision and safety</li>
                                <li>Enhances overall oral health</li>
                            </ul>

                            <h4>Procedure for Minor Oral Surgery</h4>
                            <p>
                                The procedure begins with a thorough examination and imaging to determine the surgical approach. Local anesthesia is administered, followed by careful surgical intervention to address the specific condition. Post-operative care instructions are provided to ensure proper healing.
                            </p>

                            <h4>Who Needs Minor Oral Surgery?</h4>
                            <p>
                                Minor oral surgery is recommended for patients with issues such as impacted teeth, cysts, soft tissue abnormalities, or the need for biopsies. It is suitable for those seeking safe, effective, and minimally invasive treatment for oral conditions.
                            </p>

                            <p>
                                After evaluating your oral health,
                                <strong> Dr. Sabina Aggarwal</strong> will create a personalized surgical plan and provide guidance on post-procedure care to ensure optimal healing and long-term oral health.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
