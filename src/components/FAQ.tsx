import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Plus, Minus, HelpCircle, Rocket, Users, ShieldCheck, Globe, Zap, DollarSign, Award, Settings, Star } from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button
        onClick={onClick}
        className="w-full py-6 flex items-center justify-between text-left group transition-all"
      >
        <span className={cn(
          "text-lg font-bold transition-colors",
          isOpen ? "text-maroon-800" : "text-maroon-900 group-hover:text-maroon-700"
        )}>
          {question}
        </span>
        <div className={cn(
          "w-8 h-8 rounded-full flex items-center justify-center transition-all",
          isOpen ? "bg-maroon-800 text-white rotate-180" : "bg-maroon-50 text-maroon-600 group-hover:bg-maroon-100"
        )}>
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-600 leading-relaxed max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<string | null>(null);

  const sections = [
    {
      id: 'general',
      title: 'General Questions',
      icon: HelpCircle,
      questions: [
        {
          q: "What is GAFIN?",
          a: "GAFIN (Global Accelerator for Young Innovators) is a premier global program dedicated to empowering the next generation of leaders. We provide a structured environment where young minds can turn their creative ideas into sustainable, market-ready businesses."
        },
        {
          q: "What does GAFIN do?",
          a: "We bridge the gap between ideation and implementation through intensive training, expert mentorship, and access to global networks. Our focus is on ensuring that high-potential innovations don't just stay as ideas but become impactful solutions."
        },
        {
          q: "Who is behind GAFIN?",
          a: "GAFIN is led by a passionate team of social entrepreneurs, WSA Youth Ambassadors, and industry experts. Our leadership includes Shadiah Nassanga and Racheal Mbeiza Lorna, supported by a global board of strategic advisors."
        },
        {
          q: "Is GAFIN a local or global program?",
          a: "GAFIN is a global program with deep roots in East Africa. While we have a strong presence in Uganda, our network of mentors, partners, and innovators spans across multiple continents, making us a truly international accelerator."
        }
      ]
    },
    {
      id: 'eligibility',
      title: 'Eligibility & Application',
      icon: Users,
      questions: [
        {
          q: "Who can apply?",
          a: "We welcome young innovators, entrepreneurs, and change-makers who have a passion for solving real-world problems. Whether you are a student, a fresh graduate, or a young professional, GAFIN is designed for you."
        },
        {
          q: "What is the age requirement?",
          a: "Our program specifically targets young innovators between the ages of 18 and 32. This focus allows us to tailor our mentorship and resources to the unique challenges faced by early-career entrepreneurs."
        },
        {
          q: "Can I apply as a team?",
          a: "Yes, we highly encourage team applications! Building a successful venture is a collaborative effort, and having a diverse team often increases the chances of scaling your innovation effectively."
        },
        {
          q: "Do I need a fully developed idea?",
          a: "Not necessarily. While having a clear concept is important, we accept innovations at various stages—from early-stage prototypes to validated ideas ready for market entry. Our curriculum is designed to help you refine and build upon your foundation."
        },
        {
          q: "How do I apply?",
          a: "Applying is simple! Just click on the 'Apply Now' button found throughout our website to access our online application portal. Fill in the required details about yourself and your innovation to get started."
        },
        {
          q: "What is the selection process?",
          a: "Our process involves an initial screening of applications, followed by an interview phase for shortlisted candidates. We look for scalability, impact potential, and the commitment of the innovator to their vision."
        }
      ]
    },
    {
      id: 'details',
      title: 'Program Details',
      icon: Zap,
      questions: [
        {
          q: "How long is the program?",
          a: "The core GAFIN accelerator is a 2-month intensive program. It is divided into two phases: Foundation & Validation in the first month, followed by Growth & Scaling in the second month."
        },
        {
          q: "What does the program include?",
          a: "Participants receive comprehensive business training, one-on-one mentorship, access to a global network of experts, and investor readiness support. We also provide opportunities for visibility through our partner platforms and events."
        },
        {
          q: "Is it online or physical?",
          a: "GAFIN operates on a hybrid model. Most of our training and mentorship sessions are conducted online to ensure global accessibility, while local field work and networking events provide hands-on experience."
        },
        {
          q: "What is expected from participants?",
          a: "We expect high levels of commitment, active participation in all sessions, and a proactive approach to implementing feedback. Your success in the program depends on your willingness to iterate and grow your idea."
        },
        {
          q: "How much time commitment is required?",
          a: "Participants should expect to dedicate approximately 10-15 hours per week to the program. This includes live workshops, mentorship meetings, and independent work on your business model and product."
        }
      ]
    },
    {
      id: 'cost',
      title: 'Cost & Funding',
      icon: DollarSign,
      questions: [
        {
          q: "Is the program free?",
          a: "Yes, the GAFIN accelerator program is free for selected participants. Our goal is to democratize access to high-level innovation support without financial barriers for young founders."
        },
        {
          q: "Are there any fees?",
          a: "There are no hidden fees to join or participate in the program. We are committed to supporting youth-led innovation through our strategic partnerships and ecosystem support."
        },
        {
          q: "Are there funding opportunities or prizes?",
          a: "While we don't provide direct grants to all participants, the program includes investor readiness training and opportunities to pitch to our network of angel investors and partners. Some cohorts may also feature specific prize competitions."
        }
      ]
    },
    {
      id: 'mentorship',
      title: 'Mentorship & Support',
      icon: ShieldCheck,
      questions: [
        {
          q: "Who are the mentors?",
          a: "Our mentors are industry leaders, successful entrepreneurs, and subject matter experts from around the world. They bring years of experience in sectors like Fintech, AgriTech, HealthTech, and more."
        },
        {
          q: "How does mentorship work?",
          a: "We match each innovator with a mentor whose expertise aligns with their specific needs. You will have regular scheduled meetings to discuss your progress, solve challenges, and refine your strategy."
        },
        {
          q: "Will I get one-on-one support?",
          a: "Absolutely. One-on-one support is a cornerstone of the GAFIN experience. We believe personalized guidance is essential for navigating the complex journey of building a startup."
        }
      ]
    },
    {
      id: 'benefits',
      title: 'Benefits & Outcomes',
      icon: Award,
      questions: [
        {
          q: "What will I gain from joining GAFIN?",
          a: "You will gain a market-ready business model, a refined product prototype, a strong pitch deck, and a global network of peers and mentors. Most importantly, you'll gain the confidence and skills to lead a scalable venture."
        },
        {
          q: "Will I receive a certificate?",
          a: "Yes, all participants who successfully complete the 2-month program will receive a GAFIN Certificate of Completion, recognizing their hard work and readiness for the next stage of growth."
        },
        {
          q: "What happens after the program?",
          a: "Graduates become part of the GAFIN Alumni Network, providing ongoing access to community events, partner opportunities, and a support system of fellow innovators as you continue your journey."
        }
      ]
    },
    {
      id: 'advisors',
      title: 'Advisors & Partners',
      icon: Globe,
      questions: [
        {
          q: "How can I become an advisor?",
          a: "We are always looking for experienced professionals to join our advisory board. If you have a track record of success and a passion for youth empowerment, please reach out via our 'Become an Advisor' page."
        },
        {
          q: "How can organizations partner with GAFIN?",
          a: "Organizations can partner with us through corporate sponsorship, academic collaboration, or by providing technical resources. Contact our partnership team to discuss how we can create mutual impact together."
        },
        {
          q: "What are the benefits of partnering?",
          a: "Partners gain access to a vetted pipeline of top-tier youth talent, visibility within the global innovation ecosystem, and the opportunity to contribute to sustainable development goals through youth-led solutions."
        }
      ]
    },
    {
      id: 'technical',
      title: 'Technical & Logistics',
      icon: Settings,
      questions: [
        {
          q: "Do I need internet access?",
          a: "Yes, since the program follows a hybrid model with significant online components, reliable internet access is necessary to participate in workshops and mentorship sessions."
        },
        {
          q: "What tools or platforms are used?",
          a: "We primarily use platforms like Zoom for workshops, Slack or WhatsApp for community communication, and various collaborative tools like Miro or Google Workspace for business modeling."
        },
        {
          q: "Can international participants join?",
          a: "Yes! GAFIN is a global program and we welcome participants from all over the world. Our hybrid model is specifically designed to accommodate innovators regardless of their geographic location."
        }
      ]
    },
    {
      id: 'special',
      title: 'Special Programs & Pipeline',
      icon: Star,
      questions: [
        {
          q: "What are the Special Programs linked to GAFIN?",
          a: "GAFIN integrates with several strategic talent pipelines, including the Girl Champion Awards, Miss Tourism Buganda Pageant, and Makerere University students under the HESFB scheme. These programs identify high-potential youth who are then supported through our accelerator."
        },
        {
          q: "Who are Girl Champion Awards nominees?",
          a: "These are exceptional young women recognized for their leadership and social impact. GAFIN provides them with the business training needed to scale their community-focused initiatives into sustainable ventures."
        },
        {
          q: "What is the role of Miss Tourism Buganda Pageant Queen participants?",
          a: "As cultural ambassadors, these participants use their platform to drive social change. GAFIN helps them develop innovative projects in tourism, culture, and community development, leveraging their visibility for impact."
        },
        {
          q: "Who are Makerere students under HESFB?",
          a: "These are talented students supported by the Uganda Higher Education Students Financing Board. GAFIN works with them to translate their academic excellence into practical, market-ready startups."
        },
        {
          q: "How are these groups integrated into GAFIN?",
          a: "These groups form a strategic talent pipeline. They are vetted through their respective programs and then fast-tracked into the GAFIN ecosystem to receive specialized mentorship and scaling support."
        }
      ]
    }
  ];

  return (
    <div className="bg-white py-24 px-6" id="faq">
      <div className="max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-maroon-50 text-maroon-800 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest mb-6"
          >
            <HelpCircle size={14} />
            Support Center
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-maroon-900 mb-6">Frequently Asked Questions (FAQ)</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Find answers to common questions about our program, application process, and global network. Can't find what you're looking for? Feel free to reach out to our team.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-4 space-y-2">
            <div className="sticky top-32">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-6 px-4">Categories</p>
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => {
                    const element = document.getElementById(`section-${section.id}`);
                    element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className="w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-left transition-all hover:bg-maroon-50 group"
                >
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center text-gray-400 group-hover:bg-white group-hover:text-maroon-800 transition-all shadow-sm">
                    <section.icon size={20} />
                  </div>
                  <span className="text-sm font-bold text-gray-600 group-hover:text-maroon-900">{section.title}</span>
                </button>
              ))}
            </div>
          </div>

          {/* FAQ Content */}
          <div className="lg:col-span-8 space-y-16">
            {sections.map((section) => (
              <div key={section.id} id={`section-${section.id}`} className="scroll-mt-32">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 bg-maroon-900 text-white rounded-2xl flex items-center justify-center shadow-lg">
                    <section.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-maroon-900">{section.title}</h3>
                </div>
                <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm px-8">
                  {section.questions.map((faq, idx) => (
                    <FAQItem
                      key={`${section.id}-${idx}`}
                      question={faq.q}
                      answer={faq.a}
                      isOpen={openIndex === `${section.id}-${idx}`}
                      onClick={() => setOpenIndex(openIndex === `${section.id}-${idx}` ? null : `${section.id}-${idx}`)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-32 bg-maroon-900 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <Rocket className="w-16 h-16 text-gold-500 mx-auto mb-8 animate-bounce" />
            <h2 className="text-4xl font-black mb-6">Still have questions?</h2>
            <p className="text-xl text-maroon-100 mb-12 leading-relaxed">
              We're here to support your innovation journey. Whether you're ready to apply or just want to learn more, our team is just a message away.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="https://form.jotform.com/260956269527066" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white text-maroon-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all shadow-xl"
              >
                Apply as Innovator
              </a>
              <Link 
                to="/advisors" 
                className="bg-maroon-800 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-maroon-700 transition-all border border-maroon-700"
              >
                Become an Advisor
              </Link>
              <Link 
                to="/about/contact" 
                className="bg-transparent border-2 border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all"
              >
                Contact Us
              </Link>
            </div>
            <p className="mt-12 text-sm font-bold text-maroon-300 uppercase tracking-[0.3em]">
              GAFIN – Accelerating Innovation for a Better Future.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
