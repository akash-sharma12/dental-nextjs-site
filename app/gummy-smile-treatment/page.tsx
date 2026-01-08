import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/gummy-smile-treatment/Section1";
// import Section2 from "@/components/sections/gummy-smile-treatment/Section2";
import Section9 from "@/components/sections/home-1/Section9";
import SectionHeader from "@/components/layout/SectionHeader";
export default function Home() {
  return (
    <>
      <Layout>
        <SectionHeader title="Gummy Smile Treatment" isGroup={true} linkGroup="/service" pageGroup="Our Service" current="Gummy Smile Treatment" />
        <Section1 />
        {/* <Section2 /> */}
        <Section9 />
      </Layout>
    </>
  );
}
