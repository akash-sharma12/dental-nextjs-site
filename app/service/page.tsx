import Layout from "@/components/layout/Layout";
import SectionHeader from "@/components/layout/SectionHeader";
import Section1 from "@/components/sections/service/Section1";
export default function Home() {
  return (
    <>
      <Layout>
        <SectionHeader title="Our Service" current="Our Service" isGroup={false} linkGroup="" pageGroup="" />
        <Section1 />
      </Layout>
    </>
  );
}
