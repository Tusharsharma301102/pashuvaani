import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X } from "lucide-react";

const OurStory = () => {
  const [zoomedImage, setZoomedImage] = useState(null);

  const founders = [
    {
  name: "Mr. Mohan Vij",
  role: "Founder & CEO",
  image: "/foundermohan.jpg",
  story: [
    "For Mohan Vij, the vision behind PashuVaani began with observing the everyday realities of animal care and the challenges caregivers face when reliable guidance is hard to access.",
    "He believed technology could help bridge this gap — not by replacing veterinarians, but by strengthening the connection between caregivers and trusted knowledge.",
    "With this vision, he founded PashuVaani — the Voice of Animal Health, a platform designed to make animal healthcare more accessible, informed, and proactive.",
    "Today, he leads the company’s long-term vision, building technology that empowers those who care for animals every day."
  ]
},
    {
  name: "Mr. Utkarsh Srivastava",
  role: "Co-Founder & COO",
  image: "/founderutkarsh.jpg",
  story: [
    "For Utkarsh Srivastava, joining PashuVaani meant helping transform a powerful vision into a platform capable of real impact.",
    "Coming from a non-technical background, he focuses on operations, strategy, and building the structure needed for sustainable growth.",
    "As Co-Founder and COO, he works to strengthen the company’s operational foundation by aligning teams, partnerships, and processes.",
    "He believes innovation creates possibility, but strong execution turns it into real impact."
  ]
}
  ];

  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-[#1FA7A6] via-[#38C2B4] to-[#78D65C]/10">
        <div className="max-w-2xl mx-auto px-4 text-center space-y-4">
          <h1 className="heading-font text-4xl lg:text-5xl font-bold text-white">
            Our Story
          </h1>
          <p className="heading-font text-xl lg:text-xl font-bold text-white">
            Why We Built PashuVaani
          </p>
        </div>
      </section>


      {/* Why We Built PashuVaani */}
      <section className="py-20 bg-gradient-to-b from-[#1FA7A6]/10 via-[#38C2B4]/10 to-[#78D65C]/10">
        <div className="max-w-5xl mx-auto px-6 space-y-8">
          <h2 className="heading-font text-4xl font-bold text-[#111111] text-center mb-12">
            The Beginning of PashuVaani
          </h2>
          <div className="space-y-6">
            <p className="text-lg text-[#6F6F6F] leading-relaxed">
              Some companies are created from business plans.
              Others begin with a deeper realization — that something important needs to change , PashuVaani was born from observing a challenge that exists across farms, homes, and communities: when animals fall sick, the people who care for them often face uncertainty.
            </p>

            <p className="text-lg text-[#6F6F6F] leading-relaxed">
              Farmers try to interpret symptoms without clear guidance.
              Animal caregivers search for reliable information.
              Veterinary support may not always be immediately accessible.

              Despite the critical role animals play in livelihoods, food systems, and companionship, animal healthcare often remains reactive instead of preventive. PashuVaani was founded with a vision to help change that reality — by building a platform that combines technology, data insights, and veterinary knowledge to make animal healthcare more accessible and informed.
            </p>

            <p className="text-lg text-[#1F6559] font-semibold text-xl">
              Our goal was simple yet ambitious: no animal caretaker should ever feel alone when an animal's health is at risk.
            </p>
          </div>
        </div>
      </section>


      {/* Founders Section */}
      <section className="py-20 bg-[#FAFAFA]">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="heading-font text-4xl font-bold text-[#111111] text-center mb-16">
            From the Desk of the Founders
          </h2>

          <div className="space-y-20">
            {founders.map((founder, idx) => (
              <div key={idx} className="grid lg:grid-cols-2 gap-12 items-start">

                <div className={`${idx % 2 === 0 ? "lg:order-1" : "lg:order-2"}`}>
                  <div
                    className="relative group cursor-zoom-in overflow-hidden rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 aspect-square w-3/4 mx-auto"
                    onClick={() => setZoomedImage(founder.image)}
                  >
                    <img
                      src={founder.image}
                      alt={founder.name}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>

                <div className={`space-y-6 ${idx % 2 === 0 ? "lg:order-2" : "lg:order-1"}`}>
                  <div className="space-y-2">
                    <h3 className="heading-font text-3xl font-bold text-[#111111]">
                      {founder.name}
                    </h3>
                    <p className="text-lg font-semibold text-[#1F6559]">
                      {founder.role}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {founder.story.map((paragraph, pIdx) => (
                      <p key={pIdx} className="text-lg text-[#6F6F6F] leading-relaxed">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>


      {/* The Birth of Gopu */}
      <section className="py-20 bg-gradient-to-b from-[#1FA7A6]/10 via-[#38C2B4]/10 to-[#78D65C]/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div>
              <img
                src="https://customer-assets.emergentagent.com/job_73651be8-bbea-4eee-a6be-0162100b6ac1/artifacts/mumll039_Gopu%20Ai%20Image.png"
                alt="Gopu"
                className="w-full max-w-md mx-auto"
              />
            </div>

            <div className="space-y-6">
              <h2 className="heading-font text-4xl font-bold text-[#111111]">
                The Birth of Gopu
              </h2>

              <div className="space-y-4">
                <p className="text-lg text-[#6F6F6F] leading-relaxed">
                  As we built the platform, we realized something important.
                </p>

                <p className="text-lg text-[#1F6559] font-semibold">
                  People do not connect with algorithms. They connect with warmth.
                </p>

                <p className="text-lg text-[#6F6F6F] leading-relaxed">
                  That is how Gopu was born — not just as a mascot, but as a symbol of protection, intelligence, and reassurance.
                </p>

                <p className="text-lg text-[#6F6F6F] leading-relaxed">
                  Gopu represents what we stand for: <span className="font-semibold text-[#111111]">Compassion powered by technology</span>.
                  A voice that does not panic, does not judge — but listens, understands, and guides.
                </p>

                <p className="text-lg text-[#6F6F6F] leading-relaxed">
                  In every interaction, Gopu exists to replace fear with clarity and confusion with confidence.
                  It was created to stand beside farmers when help feels out of reach.
                </p>

                <p className="text-lg text-[#6F6F6F] leading-relaxed">
                  Whether it's a late-night concern or a critical health question, Gopu is designed to respond with
                  empathy, accuracy, and speed.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Image Zoom Modal */}
      <Dialog open={!!zoomedImage} onOpenChange={() => setZoomedImage(null)}>
        <DialogContent className="max-w-4xl p-0 bg-transparent border-0">
          <div className="relative">
            <button
              onClick={() => setZoomedImage(null)}
              className="absolute -top-10 right-0 bg-white/90 hover:bg-white text-gray-900 rounded-full p-2 z-50"
            >
              <X className="w-6 h-6" />
            </button>

            <img
              src={zoomedImage}
              alt="Zoomed view"
              className="w-full h-auto rounded-lg shadow-2xl"
            />
          </div>
        </DialogContent>
      </Dialog>

    </div>
  );
};

export default OurStory;