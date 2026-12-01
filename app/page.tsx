import Intro from "@/components/Intro";
import Invite from "@/components/Invite";
import Events from "@/components/Events";
import Venue from "@/components/Venue";
import Family from "@/components/Family";
import Rsvp from "@/components/Rsvp";
import Closing from "@/components/Closing";
import FloatingMenu from "@/components/FloatingMenu";
import RevealObserver from "@/components/RevealObserver";

export default function Home() {
  return (
    <>
      <Intro />
      <main>
        <Invite />
        <Events />
        <Venue />
        <Family />
        <Rsvp />
        <Closing />
      </main>
      <FloatingMenu />
      <RevealObserver />
    </>
  );
}
