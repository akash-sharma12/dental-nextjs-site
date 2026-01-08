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
                                <li className="active"><Link href="/veneers">Veneers</Link></li>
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
                                src="/assets/img/service/veneers.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Dental Veneers</h2>

                            <p>
                                Dental veneers are thin, custom-made shells designed to cover the front surface of
                                teeth in order to improve their appearance. They are an ideal cosmetic solution for
                                correcting issues such as discolored, chipped, worn, uneven, or mildly misaligned
                                teeth, helping achieve a more balanced and attractive smile.
                            </p>

                            <p>
                                Veneers are carefully crafted to match the natural color, shape, and translucency of
                                your teeth, ensuring a seamless and natural-looking result. They not only enhance
                                aesthetics but also add strength and protection to the treated teeth.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, veneers are designed using high-quality dental materials
                                and precise techniques to deliver long-lasting and predictable results. Each veneer
                                is customized to suit the patient’s facial features, smile design, and functional
                                requirements.
                            </p>

                            <p>
                                All veneer treatments are personally planned and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, whose expertise in cosmetic dentistry ensures
                                precise detailing, natural aesthetics, and patient satisfaction at every step of
                                the treatment process.
                            </p>

                            <h4>Benefits of Dental Veneers</h4>
                            <ul>
                                <li>Improves tooth color, shape, and alignment</li>
                                <li>Natural-looking and stain-resistant</li>
                                <li>Minimally invasive cosmetic solution</li>
                                <li>Enhances overall smile aesthetics</li>
                                <li>Durable and long-lasting with proper care</li>
                                <li>Boosts confidence and facial harmony</li>
                            </ul>

                            <h4>Veneer Treatment Procedure</h4>
                            <p>
                                The veneer procedure begins with a detailed smile assessment and consultation.
                                Minimal tooth preparation may be required to ensure a perfect fit. Impressions are
                                taken and sent to the dental laboratory where custom veneers are fabricated.
                            </p>

                            <p>
                                Once ready, the veneers are carefully bonded to the teeth using advanced adhesive
                                techniques. Final adjustments and polishing are done to achieve a natural appearance
                                and comfortable bite.
                            </p>

                            <h4>Who Can Benefit from Dental Veneers?</h4>
                            <p>
                                Dental veneers are suitable for individuals looking to improve the appearance of
                                their smile without undergoing extensive dental procedures. They are ideal for
                                patients with healthy teeth and gums seeking cosmetic enhancement.
                            </p>

                            <p>
                                After a comprehensive evaluation,
                                <strong> Dr. Sabina Aggarwal</strong> will recommend whether veneers are the right
                                choice for you and design a treatment plan tailored to your aesthetic goals and
                                oral health needs.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
