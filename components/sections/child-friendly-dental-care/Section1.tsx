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
                                <li className="active"><Link href="/child-friendly-dental-care">Child-Friendly Checkups</Link></li>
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
                                src="/assets/img/service/child-friendly-dental-care.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Child-Friendly Dental Care</h2>

                            <p>
                                Child-Friendly Dental Care is a specialized approach to oral health designed to make dental visits comfortable, educational, and stress-free for children. It focuses on preventive care, early diagnosis, and gentle treatment to establish healthy dental habits from a young age.
                            </p>

                            <p>
                                Unlike standard dental care, child-friendly dentistry uses techniques, tools, and communication tailored specifically for children. This helps reduce anxiety, encourages cooperation, and ensures a positive dental experience.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, pediatric treatments are performed in a welcoming and safe environment. Special attention is given to making procedures gentle and engaging, while educating children and parents about proper oral hygiene.
                            </p>

                            <p>
                                All pediatric dental procedures are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, ensuring safe, effective, and compassionate care. Her expertise in child-friendly dentistry helps children maintain long-term oral health with a positive experience.
                            </p>

                            <h4>Benefits of Child-Friendly Dental Care</h4>
                            <ul>
                                <li>Promotes healthy dental habits from an early age</li>
                                <li>Prevents cavities, gum disease, and dental problems</li>
                                <li>Reduces fear and anxiety associated with dental visits</li>
                                <li>Early detection and treatment of dental issues</li>
                                <li>Encourages cooperation and positive dental behavior</li>
                                <li>Provides parent guidance for proper oral care</li>
                            </ul>

                            <h4>Procedure for Child-Friendly Dental Care</h4>
                            <p>
                                The procedure begins with a friendly oral examination to assess dental health. Preventive treatments like fluoride application, sealants, and gentle cleaning may be performed. Children are guided on brushing, flossing, and overall oral care to build lifelong healthy habits.
                            </p>

                            <h4>Who Needs Child-Friendly Dental Care?</h4>
                            <p>
                                This care is recommended for infants, children, and adolescents to ensure proper oral development and prevent future dental problems. It is ideal for parents seeking a safe, gentle, and educational dental experience for their children.
                            </p>

                            <p>
                                After evaluating your child’s oral health,
                                <strong> Dr. Sabina Aggarwal</strong> will create a personalized care plan and provide guidance for maintaining healthy teeth and gums at home for long-term benefits.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
