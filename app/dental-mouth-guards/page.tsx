import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/dental-mouth-guards/Section1";
// import Section2 from "@/components/sections/dental-mouth-guards/Section2";
import Section9 from "@/components/sections/home-1/Section9";
import SectionHeader from "@/components/layout/SectionHeader";
export default function Home() {
  return (
    <>
      <Layout>
        <SectionHeader title="Dental Mouth Guards" isGroup={true} linkGroup="/service" pageGroup="Our Service" current="Dental Mouth Guards" />
        <Section1 />
        {/* <Section2 /> */}
        <Section9 />
      </Layout>
    </>
  );
}
