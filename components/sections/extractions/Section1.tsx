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
                                <li className="active"><Link href="/extractions">Extractions</Link></li>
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
                                src="/assets/img/service/extractions.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Dental Extractions</h2>

                            <p>
                                Dental extractions are performed when a tooth is severely damaged, decayed, infected,
                                or causing pain that cannot be resolved through restorative treatments. While preserving
                                natural teeth is always the priority, extraction becomes necessary in certain cases to
                                protect overall oral health and prevent further complications.
                            </p>

                            <p>
                                Modern dental extraction techniques focus on precision, safety, and patient comfort.
                                With the use of advanced instruments and effective anesthesia, extractions today are
                                far more comfortable than commonly perceived. The procedure is carefully planned to
                                minimize trauma to surrounding tissues and promote faster healing.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, dental extractions are performed under strict sterilization
                                protocols using state-of-the-art equipment. Whether it is a simple extraction or a
                                more complex surgical removal, every case is handled with utmost care to ensure a
                                smooth and stress-free experience.
                            </p>

                            <p>
                                All extraction procedures are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring accurate diagnosis, gentle technique,
                                and comprehensive post-treatment guidance for optimal recovery.
                            </p>

                            <h4>When is Dental Extraction Required?</h4>
                            <ul>
                                <li>Severely decayed or damaged teeth beyond repair</li>
                                <li>Advanced gum disease causing tooth mobility</li>
                                <li>Impacted or painful wisdom teeth</li>
                                <li>Teeth fractured below the gum line</li>
                                <li>Overcrowding prior to orthodontic treatment</li>
                                <li>Persistent infection or abscess</li>
                            </ul>

                            <h4>Procedure for Dental Extractions</h4>
                            <p>
                                The procedure begins with a detailed clinical and radiographic examination to assess
                                the condition of the tooth and surrounding bone. Local anesthesia is administered to
                                ensure complete comfort. The tooth is then gently removed using controlled techniques.
                                In surgical cases, minor incisions may be required for safe removal.
                            </p>

                            <p>
                                After extraction, patients are provided with clear post-operative instructions to
                                promote proper healing and prevent complications. Pain management, diet guidance,
                                and follow-up care are explained in detail to ensure a smooth recovery process.
                            </p>

                            <h4>Who May Need Dental Extractions?</h4>
                            <p>
                                Dental extractions may be recommended for patients experiencing severe tooth pain,
                                swelling, repeated infections, or functional problems caused by damaged teeth.
                                Timely extraction can prevent the spread of infection and preserve the health of
                                surrounding teeth and gums.
                            </p>

                            <p>
                                Following a thorough assessment,
                                <strong> Dr. Sabina Aggarwal</strong> will advise whether extraction is necessary and
                                discuss suitable tooth replacement options, if required, to restore function and
                                aesthetics.
                            </p>
                        </div>



                    </div>
                </div>
            </div>
        </section>
    );
}
