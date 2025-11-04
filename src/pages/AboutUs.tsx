import React from 'react';
import PageLayout from '@/components/layout/PageLayout';
import PageHeader from '@/components/ui/PageHeader';
import CallToAction from '@/components/ui/CallToAction';
import TeamMember, { TeamMemberProps } from '@/components/about/TeamMember';
import CompanyValue from '@/components/about/CompanyValue';
import StatsSection from '@/components/ui/StatsSection';
import { 
  Compass, 
  Heart, 
  Lightbulb,
  Scale,
  Shield
} from 'lucide-react';

const teamMembers: TeamMemberProps[] = [
  {
    name: 'Alexandra Chen',
    role: 'Founder & CEO',
    bio: 'Former management consultant with a passion for connecting talent with opportunities. MBA from Harvard Business School.',
    imageSrc: '/placeholder.svg',
    linkedin: 'https://linkedin.com',
    email: 'alexandra@gratia.com'
  },
  {
    name: 'Marcus Johnson',
    role: 'CTO',
    bio: 'Engineering leader with experience at Google and Stripe. Specializes in AI-driven platforms and marketplace technologies.',
    imageSrc: '/placeholder.svg',
    linkedin: 'https://linkedin.com',
    email: 'marcus@gratia.com'
  },
  {
    name: 'Priya Sharma',
    role: 'Head of Analyst Relations',
    bio: 'Data science expert who has built analyst teams at Fortune 500 companies. Passionate about skills development.',
    imageSrc: '/placeholder.svg',
    linkedin: 'https://linkedin.com',
    email: 'priya@gratia.com'
  },
  {
    name: 'David Okafor',
    role: 'Head of Client Success',
    bio: 'Customer experience strategist who has helped scale multiple SaaS platforms. Focused on building long-term client relationships.',
    imageSrc: '/placeholder.svg',
    linkedin: 'https://linkedin.com',
    email: 'david@gratia.com'
  },
  {
    name: 'Sophia Rodriguez',
    role: 'Head of Learning & Development',
    bio: 'Former professor and EdTech leader who specializes in creating effective learning pathways for analytical professionals.',
    imageSrc: '/placeholder.svg',
    linkedin: 'https://linkedin.com',
    email: 'sophia@gratia.com'
  },
  {
    name: 'James Kim',
    role: 'Chief Financial Officer',
    bio: 'Financial expert with experience scaling startups from seed to Series C. Specializes in sustainable growth strategies.',
    imageSrc: '/placeholder.svg',
    linkedin: 'https://linkedin.com',
    email: 'james@gratia.com'
  }
];

const companyStats = [
  { value: '2020', label: 'Founded' },
  { value: '28', label: 'Team Members' },
  { value: '12', label: 'Countries' },
  { value: '$12M', label: 'Funding Raised' }
];

const AboutUs = () => {

  return (
    <PageLayout>
      <PageHeader 
        title="About Gratia" 
        subtitle="Our mission is to transform how analytical talent connects with opportunities while fostering continuous growth and development."
        accentText="Our Story"
      />

      <section className="py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <span className="inline-block bg-gratia-navy/10 text-gratia-navy font-medium px-4 py-1.5 rounded-full text-sm mb-5">
                Our Mission
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy mb-6">
                Transforming the analytical talent marketplace
              </h2>
              <div className="space-y-4 text-gratia-navy/70">
                <p>
                  Gratia was founded in 2020 with a clear vision: to create a platform that connects exceptional analytical talent with meaningful opportunities while providing continuous growth through our unique apprenticeship model.
                </p>
                <p>
                  We recognized two significant challenges in the industry: organizations struggling to find reliable analytical talent with verified skills, and analysts seeking flexible opportunities to apply their expertise while continuing to develop professionally.
                </p>
                <p>
                  Our solution bridges this gap with a tech-enabled platform that rigorously vets analysts, uses AI to create perfect matches with client needs, and fosters continuous learning through our apprenticeship approach.
                </p>
                <p className="font-medium text-gratia-navy">
                  Today, Gratia is trusted by hundreds of organizations and thousands of analysts around the world, creating value through data-driven insights while building careers.
                </p>
              </div>
            </div>
            <div className="order-1 lg:order-2 bg-gratia-navy/5 rounded-2xl p-8 animate-fade-in">
              <img 
                src="/placeholder.svg" 
                alt="Gratia founding team" 
                className="w-full h-auto rounded-lg shadow-subtle"
              />
            </div>
          </div>
        </div>
      </section>

      <StatsSection stats={companyStats} />

      <section className="py-20 bg-gratia-navy/5">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block bg-gratia-teal/10 text-gratia-teal font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              Our Values
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
              Principles that guide our work
            </h2>
            <p className="mt-4 text-lg text-gratia-navy/70">
              These core values inform everything we do, from how we build our platform to how we interact with our community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <CompanyValue 
              icon={Compass}
              title="Excellence"
              description="We are committed to the highest standards in everything we do, from our platform to our analyst vetting process."
              color="bg-gratia-navy"
            />
            <CompanyValue 
              icon={Heart}
              title="Community"
              description="We believe in the power of connection and collaboration, creating spaces for analysts to learn from each other."
              color="bg-gratia-teal"
            />
            <CompanyValue 
              icon={Lightbulb}
              title="Innovation"
              description="We constantly seek better ways to match talent with opportunity through technology and creative thinking."
              color="bg-gratia-amber"
            />
            <CompanyValue 
              icon={Shield}
              title="Trust"
              description="We build relationships based on transparency, reliability, and consistent delivery of value."
              color="bg-blue-500"
            />
            <CompanyValue 
              icon={Scale}
              title="Fairness"
              description="We create equitable opportunities for analysts and deliver fair value to our clients."
              color="bg-purple-500"
            />
            <CompanyValue 
              icon={Lightbulb}
              title="Growth Mindset"
              description="We believe in continuous learning and development for our team, our analysts, and our platform."
              color="bg-green-500"
            />
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-block bg-gratia-amber/10 text-gratia-amber font-medium px-4 py-1.5 rounded-full text-sm mb-5">
              Our Team
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy">
              Meet the people behind Gratia
            </h2>
            <p className="mt-4 text-lg text-gratia-navy/70">
              Our diverse team brings together expertise from management consulting, technology, data science, and education.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <TeamMember 
                key={index}
                name={member.name}
                role={member.role}
                bio={member.bio}
                imageSrc={member.imageSrc}
                linkedin={member.linkedin}
                email={member.email}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gratia-navy/5">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-gratia-navy/10 text-gratia-navy font-medium px-4 py-1.5 rounded-full text-sm mb-5">
                Our Approach
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-gratia-navy mb-6">
                The Apprenticeship Model
              </h2>
              <div className="space-y-4 text-gratia-navy/70">
                <p>
                  At the heart of Gratia is our innovative apprenticeship model, designed to continuously develop analytical talent while delivering exceptional value to clients.
                </p>
                <p>
                  Unlike traditional freelance platforms that simply connect clients with talent, we create structured growth paths for analysts at every stage of their career.
                </p>
                <p>
                  Junior analysts work alongside more experienced professionals, gaining real-world experience while being mentored. Senior analysts benefit from leadership opportunities and access to cutting-edge methodologies.
                </p>
                <p className="font-medium text-gratia-navy">
                  This approach ensures our analysts are constantly growing and improving, while our clients receive work that exceeds expectations and incorporates the latest analytical best practices.
                </p>
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-subtle p-8">
              <h3 className="text-xl font-heading font-semibold text-gratia-navy mb-6">The Apprenticeship Journey</h3>
              
              <div className="space-y-8">
                <div className="relative pl-8 pb-8 border-l-2 border-gratia-teal">
                  <div className="absolute left-[-8px] top-0 w-4 h-4 rounded-full bg-gratia-teal"></div>
                  <h4 className="font-heading font-semibold text-gratia-navy">Analyst Level 1</h4>
                  <p className="text-gratia-navy/70">Entry-level analysts work on projects with supervision and mentoring from senior analysts.</p>
                </div>
                
                <div className="relative pl-8 pb-8 border-l-2 border-gratia-teal">
                  <div className="absolute left-[-8px] top-0 w-4 h-4 rounded-full bg-gratia-teal"></div>
                  <h4 className="font-heading font-semibold text-gratia-navy">Analyst Level 2</h4>
                  <p className="text-gratia-navy/70">Experienced analysts who can lead projects independently while mentoring Level 1 analysts.</p>
                </div>
                
                <div className="relative pl-8 pb-8 border-l-2 border-gratia-teal">
                  <div className="absolute left-[-8px] top-0 w-4 h-4 rounded-full bg-gratia-teal"></div>
                  <h4 className="font-heading font-semibold text-gratia-navy">Analyst Level 3</h4>
                  <p className="text-gratia-navy/70">Senior analysts who manage complex projects and provide quality assurance for client deliverables.</p>
                </div>
                
                <div className="relative pl-8">
                  <div className="absolute left-[-8px] top-0 w-4 h-4 rounded-full bg-gratia-teal"></div>
                  <h4 className="font-heading font-semibold text-gratia-navy">Expert Analyst</h4>
                  <p className="text-gratia-navy/70">Domain experts who lead strategic initiatives and mentor other analysts across multiple projects.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <CallToAction 
        title="Join the Gratia Community"
        subtitle="Whether you're a client seeking analytical talent or an analyst looking for opportunities, we'd love to welcome you."
        primaryButtonText="Get Started"
        primaryButtonLink="/signup"
        secondaryButtonText="Contact Us"
        secondaryButtonLink="/contact"
      />
    </PageLayout>
  );
};

export default AboutUs;
