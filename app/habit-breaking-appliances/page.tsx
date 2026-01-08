import Layout from "@/components/layout/Layout";
import Section1 from "@/components/sections/habit-breaking-appliances/Section1";
// import Section2 from "@/components/sections/habit-breaking-appliances/Section2";
import Section9 from "@/components/sections/home-1/Section9";
import SectionHeader from "@/components/layout/SectionHeader";
export default function Home() {
  return (
    <>
      <Layout>
        <SectionHeader title="Habit Breaking Appliances" isGroup={true} linkGroup="/service" pageGroup="Our Service" current="Habit Breaking Appliances" />
        <Section1 />
        {/* <Section2 /> */}
        <Section9 />
      </Layout>
    </>
  );
}
