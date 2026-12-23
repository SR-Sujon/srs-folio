import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaCertificate } from 'react-icons/fa';
import SEO from '../components/SEO';
import { useLanguage } from '../contexts/LanguageContext';

const ExperiencePage = () => {
  const { t } = useLanguage();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const experiences = [
    {
      id: 1,
      year: '2025',
      isPresent: true,
      position: 'Software Engineer',
      company: 'MASS HOLDINGS CO., LTD',
      location: 'Tokyo, Japan',
      duration: '2025.4 - Present (~2 years)',
      jobType: 'Full-time',
      image: '/images/experience/exp_mass_holdings.png',
      description: 'Working as a Software Engineer in the IT Solution and Development Department at the MASS HOLDINGS CO., LTD head office, developing and maintaining company\'s warehouse management systems. Contributing to solutions that handle daily order processing, integrating frontend interfaces with backend systems and automated label printing functionality.',
      responsibilities: [
        {
          title: 'Full Stack Development',
          details: 'Developing and maintaining core enterprise warehouse management applications supporting daily order fulfillment using Java Spring Boot RESTful APIs, React.js with Tailwind CSS, and PostgreSQL, significantly improving workflow efficiency and fulfillment reliability.',
        },
        {
          title: 'System Integration & Development',
          details: 'Architecting dedicated microservices for thermal label printers to automate warehouse delivery slip generation and eliminate manual floor bottlenecks, while modernizing legacy logistics workflows through C# system integration and unified frontend-backend API orchestration.',
        },
        {
          title: 'Software Release & Deployment Management',
          details: 'Orchestrating end-to-end software releases and production deployments for company warehouse management systems, maintaining release stability, version control, and seamless deployment workflows to minimize system downtime.',
        },
      ],
      closing: 'Contributing to logistics technology solutions by developing and maintaining systems that support daily order processing and warehouse operations.',
      certificates: [],
      side: 'right',
      delay: 0.2,
    },
    {
      id: 2,
      year: '2024',
      isPresent: false,
      position: 'Research Assistant (AIRG Grant)',
      company: 'Ahsanullah University of Science and Technology (AUST)',
      location: 'Remote / Dhaka, Bangladesh',
      duration: '2024.11 - 2025.8 (10 months)',
      jobType: 'Part-Time Research Contract',
      image: '/images/experience/aust_logo.png',
      description: 'Worked as a Research Assistant under the AUST Internal Research Grant (AIRG) project developing PsychAI, a Bengali-supported mental health assistant powered by large language models. Contributed to advancing NLP and culturally-grounded AI research addressing mental health accessibility in underserved Bengali-speaking communities.',
      responsibilities: [
        {
          title: 'Chatbot Development & Mental Health Assessment',
          details: 'Engineered a functional Bengali chatbot capable of analyzing text and audio input to detect signs of mental health conditions including depression, anxiety, PTSD, schizophrenia-related disorders, and trauma. Implemented conversational AI pipelines optimized for clinical relevance and user engagement.',
        },
        {
          title: 'Clinical Decision Support System',
          details: 'Developed the PsychAI Analyzer Model (PAM) to assist psychologists in identifying potential mental disorder cases by generating comprehensive summary reports and evidence-based talking points from user interactions. Achieved 86.84% accuracy in symptom classification with an Average Human Evaluation Score of 4.34/5.0 by clinical psychologists.',
        },
        {
          title: 'Dataset Creation & Model Fine-tuning',
          details: 'Created MonBarta, a synthetic dataset of 200 validated mental health conversations in Bengali using few-shot generation supervised by clinical psychologists. Fine-tuned large language models using methodologies optimized for low-resource languages and specialized mental health contexts.',
        },
        {
          title: 'Research Publication',
          details: 'Published peer-reviewed research on PsychAI framework demonstrating how linguistically and culturally grounded AI can enable early mental health assessment in under-resourced communities. Research validates the effectiveness of LLM-based approaches for accessible psychological support in Bengali.',
        },
      ],
      closing: 'Delivered an end-to-end AI system bridging the mental health professional shortage in Bangladesh, combining rigorous clinical validation with practical chatbot deployment for early assessment and intervention.',
      certificates: [],
      side: 'left',
      delay: 0.3,
    },
    {
      id: 3,
      year: '2024',
      isPresent: false,
      position: 'Full Stack Developer & AI Engineer',
      company: 'Upwork',
      location: 'Freelancer',
      duration: '2024.01 - 2024.12 (1 year)',
      jobType: 'Part-Time',
      image: '/images/experience/upwork.png',
      description: 'As a Freelance AI & Web Developer, I built high-performance websites and AI-driven solutions by integrating Front-end, Back-end, and Machine Learning technologies.',
      responsibilities: [
        {
          title: 'Web Development',
          details: 'Crafted responsive UIs with HTML, CSS, JavaScript, React.js, and Vue.js. Implemented scalable Back-end logic with Node.js and Python, managed databases (MongoDB, MySQL, PostgreSQL), and developed RESTful APIs for seamless integration.',
        },
        {
          title: 'AI & Machine Learning',
          details: 'Developed predictive models, fine-tuned LLMs, and trained custom GPT models. Built AI-powered chatbots with NLP and leveraged Generative AI for automation and business optimization.',
        },
      ],
      closing: 'Delivered efficient, client-focused solutions that enhanced user experience and streamlined operations.',
      certificates: [],
      side: 'right',
      delay: 0.4,
    },
    {
      id: 4,
      year: '2023',
      isPresent: false,
      position: 'Data Science & Business Analytics Intern (GRIP)',
      company: 'The Sparks Foundation',
      location: 'Singapore (Remote)',
      duration: '2023.11 - 2023.12 (1 month)',
      jobType: 'Internship',
      image: '/images/experience/exp_tsf.jpg',
      description: 'Participated in the Graduate Rotational Internship Program (GRIP) at The Sparks Foundation, a Singapore-headquartered non-profit organization founded in 2016 dedicated to bringing parity in education. Applied data science, exploratory data analysis (EDA), predictive modeling, and Power BI interactive dashboard design to real-world datasets.',
      responsibilities: [
        {
          title: 'Data Science & Predictive Modeling',
          details: 'Performed end-to-end data acquisition, data cleaning, and feature engineering using Python (Pandas, NumPy, Scikit-learn). Developed machine learning classification and regression algorithms for predictive modeling tasks.',
        },
        {
          title: 'Business Analytics & Power BI Visualization',
          details: 'Created interactive data visualizations, multi-metric slicers, and executive reporting dashboards in Power BI. Conducted exploratory data analysis (EDA) to communicate actionable business insights and data-driven recommendations.',
        },
      ],
      closing: 'Gained hands-on experience through GRIP\'s global online internship framework, bridging theoretical data science with practical business analytics.',
      certificates: [
        {
          title: 'Certificate of Selection',
          url: 'https://links-truecertificates.s3.ap-south-1.amazonaws.com/published/2023-25-25/AYLXR32TXN.png',
          color: '#2ca50d',
        },
        {
          title: 'Certificate of Completion',
          url: 'https://links-truecertificates.s3.ap-south-1.amazonaws.com/published/2024-33-02/5VJTFN32RT.png',
          color: '#1278c7',
        },
      ],
      side: 'left',
      delay: 0.5,
    },
  ];

  return (
    <>
      <SEO 
        title={t('seo.experience.title')}
        description={t('seo.experience.description')}
        keywords={t('seo.experience.keywords')}
      />

      <div className="min-h-screen bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 transition-colors duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
          <div className="container mx-auto max-w-7xl px-4 lg:px-8">
            <Link to="/" className="inline-flex items-center gap-2 text-white hover:text-gray-200 transition-colors mb-6 group">
              <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
              {t('common.backToHome')}
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t('experience.title')}</h1>
              <p className="text-xl text-gray-100 mb-2">{t('experience.subtitle')}</p>
            </motion.div>
          </div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 lg:px-8 py-12">
          {/* Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="bg-white dark:bg-gray-800/90 rounded-2xl shadow-xl dark:shadow-gray-950/50 p-8 border-2 border-gray-100 dark:border-gray-700/80 hover:shadow-2xl transition-all duration-300"
              >
                {/* Year Badge & Present Indicator */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
                  <motion.div
                    animate={{
                      boxShadow: exp.isPresent
                        ? [
                            '0 0 20px rgba(34, 197, 94, 0.6)',
                            '0 0 40px rgba(16, 185, 129, 0.9)',
                            '0 0 20px rgba(34, 197, 94, 0.6)',
                          ]
                        : [
                            '0 0 15px rgba(59, 130, 246, 0.4)',
                            '0 0 30px rgba(147, 51, 234, 0.6)',
                            '0 0 15px rgba(59, 130, 246, 0.4)',
                          ],
                    }}
                    transition={{
                      duration: exp.isPresent ? 2 : 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className={`relative ${
                      exp.isPresent
                        ? 'bg-gradient-to-br from-emerald-400 via-green-500 to-emerald-600'
                        : 'bg-gradient-to-br from-blue-500 via-purple-600 to-blue-500'
                    } rounded-full px-6 py-3 shadow-lg`}
                  >
                    <span className="text-white font-bold text-lg">{exp.year}</span>
                  </motion.div>
                  
                  {exp.isPresent && (
                    <motion.span
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="px-4 py-2 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 rounded-full text-sm font-semibold"
                    >
                      NOW
                    </motion.span>
                  )}
                </div>

                {/* Company Info Grid */}
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  {/* Company Logo */}
                  <div className="md:col-span-1">
                    <img
                      src={exp.image}
                      alt={exp.company}
                      className="w-full h-48 object-contain rounded-xl bg-white border border-gray-200 dark:border-gray-700 shadow-sm p-4"
                    />
                  </div>

                  {/* Position Details */}
                  <div className="md:col-span-2">
                    <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-100 mb-2">{t(`items.experience.${exp.id}.position`, exp.position)}</h2>
                    <h3 className="text-xl font-semibold text-blue-600 dark:text-blue-400 mb-2">{t(`items.experience.${exp.id}.company`, exp.company)}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-2">{t(`items.experience.${exp.id}.location`, exp.location)}</p>
                    <p className="flex items-center gap-3">
                      <span className="inline-flex items-center px-3 py-1 bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 text-sm rounded-full font-semibold border border-blue-100 dark:border-blue-800/40">
                        {t(`items.experience.${exp.id}.duration`, exp.duration)}
                      </span>
                      {exp.jobType && (
                        <span className="inline-flex items-center px-2 py-0.5 bg-gray-100 dark:bg-gray-800 text-xs rounded-full text-gray-700 dark:text-gray-300 font-semibold border border-gray-200 dark:border-gray-700">
                          {t(`items.experience.${exp.id}.jobType`, exp.jobType)}
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">{t(`items.experience.${exp.id}.description`, exp.description)}</p>

                {/* Responsibilities */}
                <div className="space-y-4 mb-6">
                  <h4 className="text-xl font-bold text-gray-800 dark:text-gray-100">{t('experience.responsibilities')}:</h4>
                  {(t(`items.experience.${exp.id}.responsibilities`) || exp.responsibilities).map((resp, idx) => (
                    <div key={idx} className="bg-gray-50 dark:bg-gray-900/60 rounded-xl p-5 border border-gray-100 dark:border-gray-800 border-l-4 border-l-blue-500 dark:border-l-blue-400">
                      <h5 className="font-bold text-gray-800 dark:text-gray-100 mb-2">{resp.title}</h5>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{resp.details}</p>
                    </div>
                  ))}
                </div>

                {/* Closing */}
                {exp.closing && (
                  <p className="text-gray-600 dark:text-gray-400 italic mb-6">{t(`items.experience.${exp.id}.closing`, exp.closing)}</p>
                )}

                {/* Certificates */}
                {exp.certificates.length > 0 && (
                  <div className="border-t-2 border-gray-100 dark:border-gray-800 pt-6">
                    <h4 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
                      <FaCertificate className="text-blue-600 dark:text-blue-400" />
                      {t('certifications.title', 'Certifications')}:
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {exp.certificates.map((cert, idx) => (
                        <motion.a
                          key={idx}
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-5 py-2.5 rounded-lg text-white font-medium shadow-md hover:shadow-lg transition-all duration-300"
                          style={{ backgroundColor: cert.color }}
                        >
                          {cert.title}
                        </motion.a>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default ExperiencePage;
