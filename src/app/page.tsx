import Backdrop3D from "@/components/Backdrop3D";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import Presence from "@/components/sections/Presence";
import Work from "@/components/sections/Work";
import Systems from "@/components/sections/Systems";
import Stack from "@/components/sections/Stack";
import Connect from "@/components/sections/Connect";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Backdrop3D />
      <Navbar />
      <main className="relative">
        <Presence />
        <Work />
        <Systems />
        <Stack />
        <Connect />
      </main>
    </>
  );
}
