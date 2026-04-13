import Section1 from "./section1";
import Section2 from "./section2";

export default function Home() {
  return (
    <div className="w-full min-h-screen bg-[#ACCAE1]">
      
      {/* Layer ảnh */}
      <Section1/>
      <Section2/>
      
    </div>
  );
}