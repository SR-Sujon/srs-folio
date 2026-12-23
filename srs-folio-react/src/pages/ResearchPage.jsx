import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaGithub, FaYoutube, FaAward, FaSearch, FaDatabase, FaBookOpen, FaBook, FaDesktop } from 'react-icons/fa';
import {  
  SiResearchgate, 
  SiGooglescholar, 
  SiArxiv,
  SiElsevier,
  SiMendeley,
  SiIeee,
  SiGumroad } from 'react-icons/si';
import SEO from '../components/SEO';
import BookCard from '../components/BookCard';
import { useLanguage } from '../contexts/LanguageContext';

const getPublicationTypeMeta = (type) => {
  const normalizedType = String(type || '').toLowerCase();

  switch (normalizedType) {
    case 'book':
      return {
        label: 'Book',
        Icon: FaBook,
        badgeClassName: 'bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 text-white',
      };
    case 'conference':
      return {
        label: 'Conference',
        Icon: FaAward,
        badgeClassName: 'bg-gradient-to-r from-green-600 to-emerald-600 text-white',
      };
    case 'dataset':
      return {
        label: 'Dataset',
        Icon: FaDatabase,
        badgeClassName: 'bg-gradient-to-r from-purple-600 to-pink-600 text-white',
      };
    case 'journal':
      return {
        label: 'Journal',
        Icon: FaBookOpen,
        badgeClassName: 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white',
      };
    default:
      return {
        label: type ? String(type) : 'Publication',
        badgeClassName: 'bg-gradient-to-r from-gray-600 to-gray-700 text-white',
      };
  }
};

const ResearchPage = () => {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const publications = [
    {
      id: 'scale-and-chaos',
      type: 'book',
      title: 'Architecting for Scale & Chaos: The Solution Architect\'s Handbook on Distributed Systems, Fault Tolerance, and Real-World Resilience',
      venue: 'Independent Publication | Tokyo, Japan',
      date: 'First Edition • October 2026',
      image: '/images/publications/books/arch_scale_chaos/arch_scale_and_chaos_cover_page_front_thumbnail.jpg',
      frontCover: '/images/publications/books/arch_scale_chaos/arch_scale_and_chaos_cover_page_front.jpg',
      backCover: '/images/publications/books/arch_scale_chaos/arch_scale_and_chaos_cover_page_back.jpg',
      price: 'Pay-What-You-Want (Starting at ¥999 / ~$6.50)',
      gumroadUrl: 'https://sujoncyb.gumroad.com/l/the-solution-architects-handbook',
      description: 'A pragmatic, battle-tested handbook designed to rewire engineering intuition. Starts at 2:00 AM when dashboards turn red, teaching engineers how to build guarantees around inevitable failure across 16 in-depth chapters, 93 visual architectural blueprints, and 56 production incident post-mortems.',
      tags: ['Distributed Systems', 'Fault Tolerance', 'Chaos Engineering', 'High Availability', 'Disaster Recovery', 'Solution Architecture', 'Robotics & Logistics', 'Production AI / RAG'],
      links: [
        { icon: SiGumroad, title: 'Gumroad', url: 'https://sujoncyb.gumroad.com/l/the-solution-architects-handbook', color: '#FF90E8' }
      ],
      gradient: 'from-amber-500 via-orange-500 to-rose-600'
    },
    {
      id: 1,
      type: 'conference',
      title: 'MonBarta: Deep Dive into Psychological Diagnosis of Mental Health Conversations Using LLM',
      venue: '2025 IEEE 9th International Conference on Software Engineering & Computer Systems (ICSECS) | IEEE',
      date: 'Date of Conference: 15-16 October 2025 (Added to IEEE Xplore: 12 January 2026)',
      image: '/images/publications/IEEE_Xplore_logo.png', 
      description: 'To address the shortage of mental health professionals and cultural stigma in Bangladesh, this study introduces PsychAI, a Bengali-supported mental health assistant developed using Large Language Models (LLMs). The research presents MonBarta, a synthetic dataset comprising 200 validated Bengali mental health conversations generated via a few-shot approach and supervised by clinical psychologists. By fine-tuning LLMs, the authors developed the PsychAI Analyzer Model (PAM) to classify symptoms from client-assistant conversations—effectively identifying conditions like depression, anxiety, PTSD, and schizophrenia-related disorders with an accuracy of 86.84% and an Average Human Evaluation Score (AHES) of 4.34 out of 5.',
      tags: ['LLMs', 'Fine-tuning', 'Mental Health', 'Bengali NLP', 'Few-shot Learning', 'Psychology', 'Dataset Generation', 'GenAI'],
      links: [
        { icon: SiResearchgate, title: 'ResearchGate', url: 'https://www.researchgate.net/publication/399698915_MonBarta_Deep_Dive_into_Psychological_Diagnosis_of_Mental_Health_Conversations_Using_LLM', color: '#00796B' },
        { icon: SiIeee, title: 'IEEE Xplore', url: 'https://ieeexplore.ieee.org/document/11278934', color: '#00629B' },
        { icon: FaAward, title: 'Presenter Certificate', url: '/files/research/icsecs25-best-presenter-certificate.pdf', color: '#D97706' },
        { icon: FaDesktop, title: 'Presentation Slides', url: '/files/research/Mbarta-Conference-Presentation-Slides.pdf', color: '#2563EB' }
      ],
      gradient: 'from-green-500 via-teal-500 to-emerald-500'
    },
    {
      id: 2,
      type: 'dataset',
      title: 'Bengali Social Media Depressive Dataset (BSMDD)',
      venue: 'Mendeley Data',
      date: 'Published: 14 October 2024',
      version: 'Version 1',
      doi: '10.17632/pdtyb7df6z.1',
      image: '/images/publications/Mendeley_Logo_Vertical.png',
      description: 'Our dataset, BSMDD, was collected from various open social media platforms and translated and annotated by native Bengali speakers with expertise in both language and mental health. It contains 21,910 cleaned samples, including 10,961 labeled as Depressed and 10,949 as Non-Depressed. The dataset is publicly accessible, providing a valuable resource for further research in depression detection in Bengali social media content. The expert annotation process, conducted by professionals, ensures high validity, making BSMDD particularly important for advancing mental health research through social media analysis.',
      tags: ['Mental Health', 'Data Science', 'Bengali NLP', 'Social Media Data', 'GenAI', 'Explainable-AI', 'Psychology'],
      links: [
        { icon: SiResearchgate, title: 'ResearchGate', url: 'https://www.researchgate.net/publication/384660753_Bengali_Social_Media_Depressive_Dataset_BSMDD', color: '#00796B' },
        { icon: SiMendeley, title: 'Mendeley Data', url: 'https://data.mendeley.com/datasets/pdtyb7df6z/1', color: '#9D1620' },
        { icon: SiGooglescholar, title: 'Google Scholar', url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=6_LoU_kAAAAJ&citation_for_view=6_LoU_kAAAAJ:d1gkVwhDpl0C', color: '#4285F4' },
        { icon: SiArxiv, title: 'arXiv', url: 'https://arxiv.org/html/2401.07310v1', color: '#B31B1B' },
        { icon: FaGithub, title: 'GitHub', url: 'https://github.com/SR-Sujon/Harnessing-LLMs-over-transformer-models-for-detecting-Bengali-depressive-text-A-comprehensive-study', color: '#181717' }
      ],
      gradient: 'from-purple-500 via-pink-500 to-red-500'
    },
    {
      id: 3,
      type: 'journal',
      title: 'Harnessing Large Language Models Over Transformer Models for Detecting Bengali Depressive Social Media Text: A Comprehensive Study',
      venue: 'Natural Language Processing Journal | ELSEVIER',
      date: 'Volume 7, June 2024, 100075',
      image: '/images/publications/ELSEVIER_NLP.png',
      description: 'This study focuses on early detection of depression, particularly in extroverted social media users, using LLMs such as GPT 3.5, GPT 4 and our proposed GPT 3.5 fine-tuned model DepGPT, as well as advanced Deep learning models(LSTM, Bi-LSTM, GRU, BiGRU) and Transformer models(BERT, BanglaBERT, SahajBERT, BanglaBERT-Base). The study categorized Reddit and X datasets into "Depressive" and "Non-Depressive" segments, translated into Bengali by native speakers with expertise in mental health, resulting in the creation of the Bengali Social Media Depressive Dataset (BSMDD).',
      tags: ['LLMs', 'Transformers', 'Deep Learning', 'Prompt Engineering', 'Fine-tuning', 'Explainable-AI', 'Psychology', 'GenAI'],
      links: [
        { icon: SiResearchgate, title: 'ResearchGate', url: 'https://www.researchgate.net/publication/380628761_Harnessing_large_language_models_over_transformer_models_for_detecting_Bengali_depressive_social_media_text_A_comprehensive_study', color: '#00796B' },
        { icon: SiElsevier, title: 'ELSEVIER', url: 'https://www.sciencedirect.com/science/article/pii/S2949719124000232?via%3Dihub', color: '#FF6C00' },
        { icon: SiGooglescholar, title: 'Google Scholar', url: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=6_LoU_kAAAAJ&citation_for_view=6_LoU_kAAAAJ:d1gkVwhDpl0C', color: '#4285F4' },
        { icon: SiArxiv, title: 'arXiv', url: 'https://arxiv.org/html/2401.07310v1', color: '#B31B1B' },
        { icon: FaAward, title: 'Proof of Acceptance', url: 'https://drive.google.com/file/d/1cveaaJXQnT5mTy_pQ6J-c_jRw8dwj7Ij/view?usp=sharing', color: '#D97706' },
        { icon: FaYoutube, title: 'Video Demo', url: 'https://youtu.be/re6NRP1HtE0', color: '#FF0000' },
        { icon: FaGithub, title: 'GitHub', url: 'https://github.com/SR-Sujon/Harnessing-LLMs-over-transformer-models-for-detecting-Bengali-depressive-text-A-comprehensive-study', color: '#181717' }
      ],
      gradient: 'from-blue-500 via-cyan-500 to-teal-500'
    }
  ];

  const types = [
    { label: t('research.filters.all'), value: 'All' },
    { label: t('research.filters.book'), value: 'book' },
    { label: t('research.filters.conference'), value: 'conference' },
    { label: t('research.filters.journal'), value: 'journal' },
    { label: t('research.filters.dataset'), value: 'dataset' },
  ];

  const filteredPublications = publications.filter(pub => {
    const matchesType = filter === 'All' || String(pub.type || '').toLowerCase() === filter;
    const query = searchTerm.toLowerCase().trim();
    if (!query) return matchesType;
    const localizedTitle = t(`items.research.items.${pub.id}.title`, pub.title).toLowerCase();
    const localizedDesc = t(`items.research.items.${pub.id}.description`, pub.description).toLowerCase();
    const localizedVenue = t(`items.research.items.${pub.id}.venue`, pub.venue).toLowerCase();
    const matchesSearch = pub.title.toLowerCase().includes(query) ||
                         localizedTitle.includes(query) ||
                         pub.description.toLowerCase().includes(query) ||
                         localizedDesc.includes(query) ||
                         pub.venue.toLowerCase().includes(query) ||
                         localizedVenue.includes(query) ||
                         pub.tags.some(tag => tag.toLowerCase().includes(query));
    return matchesType && matchesSearch;
  });

  const bookSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Book',
        '@id': 'https://sr-sujon.com/research#book-scale-and-chaos',
        'name': 'Architecting for Scale & Chaos',
        'alternateName': "The Solution Architect's Handbook on Distributed Systems, Fault Tolerance, and Real-World Resilience",
        'headline': "The Solution Architect's Handbook on Distributed Systems, Fault Tolerance, and Real-World Resilience",
        'author': {
          '@type': 'Person',
          'name': 'Saidur Rahman Sujon',
          'url': 'https://sr-sujon.com/',
          'jobTitle': 'Systems Architect & Software Engineer',
          'sameAs': [
            'https://github.com/SR-Sujon',
            'https://www.linkedin.com/in/sr-sujon',
            'https://sujoncyb.gumroad.com'
          ]
        },
        'publisher': {
          '@type': 'Organization',
          'name': 'Independent Publication (Tokyo, Japan)',
          'location': {
            '@type': 'Place',
            'address': {
              '@type': 'PostalAddress',
              'addressLocality': 'Tokyo',
              'addressCountry': 'JP'
            }
          }
        },
        'datePublished': '2026-10-01',
        'inLanguage': 'en',
        'bookFormat': 'https://schema.org/EBook',
        'url': 'https://sr-sujon.com/research',
        'image': 'https://sr-sujon.com/images/publications/books/arch_scale_chaos/arch_scale_and_chaos_cover_page_front.jpg',
        'thumbnailUrl': 'https://sr-sujon.com/images/publications/books/arch_scale_chaos/arch_scale_and_chaos_cover_page_front_thumbnail.jpg',
        'description': 'A pragmatic, battle-tested handbook on distributed systems, high throughput, and chaos engineering. Featuring 16 chapters, 93 visual architectural blueprints, 56 production incident post-mortems, and production-ready artifacts.',
        'genre': ['Distributed Systems', 'Software Architecture', 'Chaos Engineering', 'Cloud Computing', 'Fault Tolerance'],
        'offers': {
          '@type': 'Offer',
          'price': '999',
          'priceCurrency': 'JPY',
          'availability': 'https://schema.org/InStock',
          'url': 'https://sujoncyb.gumroad.com/l/the-solution-architects-handbook',
          'category': 'EBook',
          'seller': {
            '@type': 'Person',
            'name': 'Saidur Rahman Sujon'
          }
        }
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://sr-sujon.com/'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Publications & Books',
            'item': 'https://sr-sujon.com/research'
          }
        ]
      }
    ]
  };

  return (
    <>
      <SEO 
        title={t('seo.research.title')}
        description={t('seo.research.description')}
        keywords={t('seo.research.keywords')}
        ogImage="/images/publications/books/arch_scale_chaos/arch_scale_and_chaos_cover_page_front_thumbnail.jpg"
        ogType="book"
        canonicalUrl="https://sr-sujon.com/research"
        schema={bookSchema}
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
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t('research.title')}</h1>
              <p className="text-xl text-gray-100 mb-2">{t('research.subtitle')}</p>
            </motion.div>
          </div>
        </div>

        <div className="container mx-auto max-w-7xl px-4 lg:px-8 py-12">
          {/* Search and Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            {/* Search Bar */}
            <div className="relative mb-6">
              <input
                type="text"
                placeholder={t('common.searchPublications')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 pl-12 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 outline-none transition-all duration-300"
              />
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-xl" />
            </div>

            {/* Type Filters */}
            <div className="flex flex-wrap gap-3 justify-center">
              {types.map((type) => (
                <motion.button
                  key={type.value}
                  onClick={() => setFilter(type.value)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    filter === type.value
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border-2 border-gray-200 dark:border-gray-700 hover:border-blue-400'
                  }`}
                >
                  {type.label}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Results Count */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-gray-600 dark:text-gray-400 mb-6 text-center"
          >
            {t('research.showing', { filtered: filteredPublications.length, total: publications.length })}
          </motion.p>

          {/* Publications */}
          <div className="space-y-12">
            {filteredPublications.map((pub, index) => {
              if (pub.type === 'book') {
                return <BookCard key={pub.id} pub={pub} index={index} />;
              }

              return (
                <motion.article
                  key={pub.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-white dark:bg-gray-800/90 rounded-3xl shadow-xl dark:shadow-gray-950/50 hover:shadow-2xl transition-all duration-150 overflow-hidden border-2 border-gray-100 dark:border-gray-700/80"
                >
                {/* Gradient Top Bar */}
                <div className={`h-3 bg-gradient-to-r ${pub.gradient}`}></div>

                <div className="p-8 lg:p-10">
                  <div className="grid lg:grid-cols-4 gap-8">
                    {/* Left Side - Logo/Image */}
                    <div className="lg:col-span-1">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.15, ease: 'easeOut' }}
                        className="relative"
                      >
                        <div className={`absolute inset-0 bg-gradient-to-r ${pub.gradient} blur-xl opacity-30 rounded-2xl`}></div>
                        <div className="relative bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border-2 border-gray-100 dark:border-gray-700">
                          <img 
                            src={pub.image} 
                            alt={pub.venue}
                            className="w-full h-auto object-contain"
                          />
                        </div>
                      </motion.div>

                      {/* Type Badge */}
                      <div className="mt-6 text-center">
                        {(() => {
                          const { label, Icon, badgeClassName } = getPublicationTypeMeta(pub.type);

                          return (
                            <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${badgeClassName}`}>
                              {Icon ? <Icon className="inline mr-2" /> : null}
                              {label}
                            </span>
                          );
                        })()}
                      </div>
                    </div>

                    {/* Right Side - Content */}
                    <div className="lg:col-span-3">
                      {/* Title */}
                      <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 dark:text-gray-100 mb-3 leading-tight">
                        {t(`items.research.items.${pub.id}.title`)}
                      </h2>

                      {/* Venue & Date */}
                      <div className="mb-4">
                        <p className="text-lg font-semibold text-blue-600 dark:text-blue-400">{t(`items.research.items.${pub.id}.venue`)}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-300">{t(`items.research.items.${pub.id}.date`)}</p>
                        {pub.version && <p className="text-sm text-gray-500 dark:text-gray-400">{pub.version}</p>}
                        {pub.doi && <p className="text-sm text-gray-500 dark:text-gray-400 font-mono">DOI: {pub.doi}</p>}
                      </div>

                      {/* Description */}
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                        {t(`items.research.items.${pub.id}.description`)}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {pub.tags.map((tag, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border border-gray-200/60 dark:border-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-150"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Links */}
                      <div className="flex flex-wrap gap-3">
                        {pub.links.map((link, idx) => {
                          const Icon = link.icon;
                          return (
                            <motion.a
                              key={idx}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              whileHover={{ scale: 1.05, y: -2 }}
                              whileTap={{ scale: 0.95 }}
                              transition={{ duration: 0.15, ease: 'easeOut' }}
                              className="flex items-center gap-2 px-5 py-2.5 text-white rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-150 border border-white/10"
                              style={{ backgroundColor: link.color }}
                            >
                              <Icon className="text-lg" />
                              {t(`items.research.links.${link.title}`, link.title)}
                            </motion.a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
              );
            })}
          </div>

          {/* No Results */}
          {filteredPublications.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">{t('research.noResults')}</h3>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

export default ResearchPage;
