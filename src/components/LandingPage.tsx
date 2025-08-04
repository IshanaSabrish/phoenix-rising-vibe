import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Section = ({ children, className = '' }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6 }}
      className={`py-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto ${className}`}
    >
      {children}
    </motion.section>
  );
};

const Card = ({ children, className = '' }) => (
  <div className={`bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 hover:border-orange-500/50 transition-all duration-300 ${className}`}>
    {children}
  </div>
);

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-gray-100 font-sans">
      {/* Hero Section */}
      <Section className="min-h-[80vh] flex items-center justify-center text-center">
        <div>
          <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
            🚀 Welcome to Club Phoenix
          </h1>
          <p className="text-xl sm:text-2xl text-gray-300 max-w-3xl mx-auto">
            <strong>Where Phoenix Rises to Innovation</strong>
          </p>
        </div>
      </Section>

      {/* Vision Section */}
      <Section>
        <Card>
          <h2 className="text-2xl font-bold mb-4 flex items-center">🔭 Our Vision</h2>
          <p className="text-gray-300 mb-4">
            At <strong>Club Phoenix</strong>, we're building a vibrant, inclusive community where curiosity for Artificial Intelligence transforms into collaborative innovation.
          </p>
          <p className="text-gray-300">
            We envision ourselves as a <strong>launchpad for future tech leaders</strong> — empowering every member not just to explore the future of AI, but to <strong>actively shape it</strong>.
          </p>
        </Card>
      </Section>

      {/* Mission Section */}
      <Section>
        <Card>
          <h2 className="text-2xl font-bold mb-4 flex items-center">🎯 Our Mission</h2>
          <p className="text-gray-300 mb-4 italic">
            🗣️ "We teach what we know and learn what we don't."
          </p>
          <p className="text-gray-300 mb-4">
            We're on a mission to <strong>demystify AI</strong> through shared learning, hands-on application, and real-world problem-solving.
          </p>
          <p className="text-gray-300">
            Our goal is to transform theoretical knowledge into <strong>practical skillsets</strong> — giving members the confidence to <strong>create, experiment, and lead</strong> in the AI-driven world.
          </p>
        </Card>
      </Section>

      {/* What We Do */}
      <Section>
        <h2 className="text-3xl font-bold mb-12 text-center">🌱 What We Do: From Idea to Impact</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {/* Workshop Card */}
          <Card>
            <h3 className="text-xl font-bold mb-3 flex items-center">🛠️ Learn by Doing – Hands-On Workshops</h3>
            <p className="text-gray-300 mb-3">
              No dry lectures here. We take you from concept to creation — like building your own neural network from scratch.
            </p>
            <p className="text-gray-300 mb-3">
              Our workshops are <strong>project-based</strong> and <strong>application-driven</strong>.
            </p>
            <p className="text-orange-400 font-medium">
              Focus Areas: Machine Learning · Deep Learning · NLP · Computer Vision · Data Science · and more.
            </p>
          </Card>

          {/* Expert Talks Card */}
          <Card>
            <h3 className="text-xl font-bold mb-3 flex items-center">🧠 Insights from the Vanguard – AI Expert Talks & Webinars</h3>
            <p className="text-gray-300 mb-3">
              Meet the minds shaping the future.
            </p>
            <p className="text-gray-300">
              From researchers to industry leaders, our speaker sessions provide real-world insights, career roadmaps, and discussions on <strong>AI ethics, trends, and innovation.</strong>
            </p>
          </Card>

          {/* Newsletter Card */}
          <Card>
            <h3 className="text-xl font-bold mb-3 flex items-center">🔁 The Phoenix Pulse – Curated Newsletters</h3>
            <p className="text-gray-300 mb-3">
              Stay in the loop without the noise.
            </p>
            <p className="text-gray-300 mb-3">
              Our handpicked newsletters deliver:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-gray-300 mb-4">
              <li>Key AI news</li>
              <li>Simplified research paper breakdowns</li>
              <li>Learning resources — straight to your inbox.</li>
            </ul>
            <p className="text-orange-400 font-medium">
              Stay curious. Stay ahead.
            </p>
          </Card>

          {/* Project Showcase Card */}
          <Card>
            <h3 className="text-xl font-bold mb-3 flex items-center">🎤 From Concept to Creation – Project Showcases</h3>
            <p className="text-gray-300">
              Whether it's your first AI tool or a capstone project — <strong>show it off</strong>.
            </p>
            <p className="text-gray-300 mt-3">
              Get feedback, build your portfolio, and inspire others in our community-driven showcases.
            </p>
          </Card>

          {/* Study Groups Card */}
          <Card className="md:col-span-2">
            <h3 className="text-xl font-bold mb-3 flex items-center">🔄 The Learning Loop – Study Groups & Collaborative Projects</h3>
            <p className="text-gray-300 mb-3">
              We believe in <strong>co-creation</strong>.
            </p>
            <p className="text-gray-300 mb-3">
              Join forces with peers to brainstorm, code, and solve problems together.
            </p>
            <p className="text-orange-400 font-medium">
              From debugging tough bugs to reimagining model architectures — you grow faster when you learn together.
            </p>
          </Card>
        </div>
      </Section>

      {/* CTA Section */}
      <Section className="text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">🔥 Join the Movement</h2>
          <p className="text-xl text-gray-300 mb-8">
            Club Phoenix isn't just a club. It's a <strong>collective evolution</strong>.
          </p>
          <p className="text-2xl text-orange-400 font-bold mb-8">
            Ready to build, learn, and lead the AI revolution?
          </p>
          <button className="bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105">
            Join Us Today
          </button>
        </div>
      </Section>
    </div>
  );
};

export default LandingPage;
