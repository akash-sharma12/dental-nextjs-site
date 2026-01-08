import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/restricted-mouth-opening-treatment/Section1";
// import Section2 from "@/components/sections/restricted-mouth-opening-treatment/Section2";
import Section9 from "@/components/sections/home-1/Section9";
import SectionHeader from "@/components/layout/SectionHeader";
export default function Home() {
  return (
    <>
      <Layout>
        <SectionHeader title="Restricted Mouth Opening Treatment" isGroup={true} linkGroup="/service" pageGroup="Our Service" current="Restricted Mouth Opening Treatment" />
        <Section1 />
        {/* <Section2 /> */}
        <Section9 />
      </Layout>
    </>
  );
}
