import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/minor-oral-surgery/Section1";
// import Section2 from "@/components/sections/minor-oral-surgery/Section2";
import Section9 from "@/components/sections/home-1/Section9";
import SectionHeader from "@/components/layout/SectionHeader";
export default function Home() {
  return (
    <>
      <Layout>
        <SectionHeader title="Minor Oral Surgery" isGroup={true} linkGroup="/service" pageGroup="Our Service" current="Minor Oral Surgery" />
        <Section1 />
        {/* <Section2 /> */}
        <Section9 />
      </Layout>
    </>
  );
}
