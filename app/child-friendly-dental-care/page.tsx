import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/child-friendly-dental-care/Section1";
// import Section2 from "@/components/sections/child-friendly-dental-care/Section2";
import Section9 from "@/components/sections/home-1/Section9";
import SectionHeader from "@/components/layout/SectionHeader";
export default function Home() {
  return (
    <>
      <Layout>
        <SectionHeader title="Child Friendly Dental Care" isGroup={true} linkGroup="/service" pageGroup="Our Service" current="Child Friendly Dental Care" />
        <Section1 />
        {/* <Section2 /> */}
        <Section9 />
      </Layout>
    </>
  );
}
