import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import TitleSection from '@/components/TitleSection'
import Introduction from '@/components/Introduction'
import AboutLantmannen from '@/components/AboutLantmannen'
import Overview from '@/components/Overview'
import PeopleBrandPromise from '@/components/PeopleBrandPromise'
import Cornerstone from '@/components/Cornerstone'
import CulturePromise from '@/components/CulturePromise'
import CommunicationExamples from '@/components/CommunicationExamples'
import CopyExamples from '@/components/CopyExamples'
import Contact from '@/components/Contact'
import VisionMission from '@/components/Appendix/VisionMission'
import Values from '@/components/Appendix/Values'
import LeadershipStars from '@/components/Appendix/LeadershipStars'
import CareerPaths from '@/components/Appendix/CareerPaths'
import Footer from '@/components/Footer'

const cornerstones = [
  {
    id: 'stronger-together',
    title: 'Stronger Together',
    tagline: 'Collaboration is in our DNA',
    description:
      'As a farmer-owned cooperative, we understand the power of working together. We share knowledge, support each other, and believe that our collective strength is greater than the sum of our parts. At Lantmännen, you are never alone.',
    proofPoints: [
      'Farmer-owned cooperative structure with 18,000 members',
      'Cross-functional collaboration across business areas',
      'Mentorship and knowledge-sharing programs',
      'Team-based problem solving and innovation',
      'Global network with local presence',
    ],
    quote: {
      text: 'The collaborative spirit here is genuine. People actually want to help each other succeed.',
      author: 'Project Manager, Lantmännen Maskin',
    },
    image: '/images/DSC01794.jpg',
    icon: 'users' as const,
  },
  {
    id: 'more-to-explore',
    title: 'More to Explore',
    tagline: 'Endless opportunities to grow',
    description:
      'With operations across agriculture, food, energy, and machinery, Lantmännen offers a world of possibilities. Whether you want to deepen your expertise, move across functions, or explore new markets - there is always more to discover.',
    proofPoints: [
      'Diverse business areas and career tracks',
      'Internal mobility and cross-division opportunities',
      'Leadership development programs',
      'Expert career paths alongside management tracks',
      'International assignments and exposure',
    ],
    quote: {
      text: "I started in logistics and now lead sustainability initiatives. The company supported my journey every step of the way.",
      author: 'Sustainability Lead, Lantmännen Cerealia',
    },
    image: '/images/DSC01874.jpg',
    icon: 'compass' as const,
    reverse: true,
  },
  {
    id: 'break-new-ground',
    title: 'Break New Ground',
    tagline: 'Pioneering sustainable agriculture',
    description:
      'For over a century, we have been at the forefront of agricultural innovation. Today, we continue to push boundaries - developing sustainable solutions, embracing new technologies, and leading the transformation of food systems.',
    proofPoints: [
      'Industry-leading R&D investments',
      'Focus on sustainable and regenerative agriculture',
      'Innovation labs and intrapreneurship programs',
      'Partnerships with universities and startups',
      'Climate-neutral ambitions and action plans',
    ],
    quote: {
      text: "Here, ideas are valued no matter where they come from. I've been able to turn my ideas into real innovations.",
      author: 'R&D Scientist, Lantmännen Research',
    },
    image: '/images/DSC02089.jpg',
    icon: 'lightbulb' as const,
  },
]

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navigation />
      <Hero />
      <TitleSection />
      <Introduction />
      <AboutLantmannen />
      <Overview />
      <PeopleBrandPromise />

      {/* Cornerstones Section */}
      <div id="cornerstones">
        {cornerstones.map((cornerstone) => (
          <Cornerstone key={cornerstone.id} {...cornerstone} />
        ))}
      </div>

      <CulturePromise />
      <CommunicationExamples />
      <CopyExamples />

      {/* Appendix Section */}
      <section id="appendix" className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif mb-6">
              Appendix
            </h2>
            <p className="text-lg text-lm-grey max-w-3xl mx-auto">
              Deep dive into the foundations of our People Brand.
            </p>
          </div>

          <VisionMission />
          <Values />
          <LeadershipStars />
          <CareerPaths />
        </div>
      </section>

      <Contact />
      <Footer />
    </main>
  )
}
