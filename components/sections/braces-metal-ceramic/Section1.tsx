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
                                <li className="active"><Link href="/braces-metal-ceramic">Braces (Metal & Ceramic)</Link></li>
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
                                src="/assets/img/service/braces-metal-ceramic.jpg"
                                alt="Tooth Colored Fillings Treatment"
                                className="img-fluid w-100"
                            />
                        </div>

                        {/* SERVICE CONTENT */}
                        <div className="service-content">
                            <h2 className="service-title">Braces (Metal & Ceramic)</h2>

                            <p>
                                Braces are a proven and effective orthodontic treatment used to correct misaligned teeth, bite issues, and jaw irregularities. Metal and ceramic braces work by gradually applying controlled pressure to move teeth into their ideal positions, improving both dental function and overall smile aesthetics.
                            </p>

                            <p>
                                Metal braces are highly durable and efficient, making them suitable for complex alignment cases, while ceramic braces offer a more discreet option by blending with the natural tooth color. Both types provide reliable, long-term results when customized to the patient’s orthodontic needs.
                            </p>

                            <p>
                                At Ultratech Dental Clinic, braces treatment is planned with detailed orthodontic evaluation and precise treatment mapping. Advanced techniques and high-quality materials are used to ensure effective tooth movement, enhanced comfort, and predictable outcomes throughout the treatment duration.
                            </p>

                            <p>
                                All orthodontic treatments are personally supervised and performed by
                                <strong> Dr. Sabina Aggarwal</strong>, who ensures meticulous planning, regular monitoring, and patient education at every stage. Her patient-centered approach focuses on achieving optimal alignment while maintaining oral health and comfort.
                            </p>

                            <h4>Benefits of Metal & Ceramic Braces</h4>
                            <ul>
                                <li>Corrects crooked, crowded, and misaligned teeth</li>
                                <li>Improves bite alignment and jaw function</li>
                                <li>Metal braces offer high strength and efficiency</li>
                                <li>Ceramic braces provide a more aesthetic appearance</li>
                                <li>Long-lasting and predictable orthodontic results</li>
                                <li>Enhances smile confidence and oral health</li>
                            </ul>

                            <h4>Procedure for Braces Treatment</h4>
                            <p>
                                The treatment begins with a comprehensive orthodontic assessment, including X-rays, photographs, and dental impressions. Based on the diagnosis, suitable braces are placed, and periodic adjustments are scheduled to guide teeth into proper alignment. Treatment duration varies depending on case complexity and patient response.
                            </p>

                            <h4>Who Needs Braces?</h4>
                            <p>
                                Braces are recommended for children, teenagers, and adults with crooked teeth, overcrowding, gaps, bite problems, or jaw alignment issues. Both metal and ceramic braces are suitable for patients seeking effective orthodontic correction with options for durability or discretion.
                            </p>

                            <p>
                                After a detailed evaluation,
                                <strong> Dr. Sabina Aggarwal</strong> will recommend the most appropriate braces option and create a personalized orthodontic treatment plan based on your dental condition and lifestyle preferences.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
