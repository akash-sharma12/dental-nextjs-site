import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/crowns-bridges/Section1";
// import Section2 from "@/components/sections/crowns-bridges/Section2";
import Section9 from "@/components/sections/home-1/Section9";
import SectionHeader from "@/components/layout/SectionHeader";
export default function Home() {
  return (
    <>
      <Layout>
        <SectionHeader title="Crowns & Bridges" isGroup={true} linkGroup="/service" pageGroup="Our Service" current="Crowns & Bridges" />
        <Section1 />
        {/* <Section2 /> */}
        <Section9 />
      </Layout>
    </>
  );
}
