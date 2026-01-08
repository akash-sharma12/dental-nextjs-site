import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/braces-metal-ceramic/Section1";
// import Section2 from "@/components/sections/braces-metal-ceramic/Section2";
import Section9 from "@/components/sections/home-1/Section9";
import SectionHeader from "@/components/layout/SectionHeader";
export default function Home() {
  return (
    <>
      <Layout>
        <SectionHeader title="Braces Metal Ceramic" isGroup={true} linkGroup="/service" pageGroup="Our Service" current="Braces Metal Ceramic" />
        <Section1 />
        {/* <Section2 /> */}
        <Section9 />
      </Layout>
    </>
  );
}
