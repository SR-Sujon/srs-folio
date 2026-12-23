import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowLeft, FaSearch, FaCertificate, FaTrophy, FaExternalLinkAlt } from 'react-icons/fa';
import { SiCredly } from 'react-icons/si';
import SEO from '../components/SEO';
import { useLanguage } from '../contexts/LanguageContext';

const getCertificationTimestamp = (cert) => {
  const dates = [...(cert.date || '').matchAll(/(January|February|March|April|May|June|July|August|September|October|November|December)\s+(?:\d{1,2},?\s+)?(\d{4})/gi)];
  return dates.reduce((latest, match) => {
    const timestamp = Date.parse(`${match[1]} 1 ${match[2]}`);
    return Number.isNaN(timestamp) ? latest : Math.max(latest, timestamp);
  }, 0);
};

const CertificationsPage = () => {
  const { t } = useLanguage();
  const location = useLocation();
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        const elem = document.getElementById(id);
        if (elem) {
          elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);
      return () => clearTimeout(timer);
    }

    window.scrollTo(0, 0);
  }, [location.hash]);

  const certData = {
    programs: [
      {
        id: 9,
        title: 'Foundations of Financial Engineering',
        institution: 'WorldQuant University',
        date: 'August 2026',
        logos: ['/images/certifications/WQU/wqu_logo.png'],
        type: 'Programs & Specializations',
        programType: 'financialEngineering',
        achievements: [
          { label: '8 Graduate Credits', color: '#0d9488' },
          { label: 'MSc in Financial Engineering', color: '#4f46e5' }
        ],
        certificates: [
          {
            title: 'Graduate Credential Certificate',
            url: '/images/certifications/WQU/FoundationsofFinancialEngineering20260814-21-g6cn7h.pdf',
            color: '#0d9488'
          },
          {
            title: 'Credly Verification',
            url: 'https://www.credly.com/badges/61fc280a-47d8-40d9-b28f-84ac51fe849b/public_url',
            color: '#FF6B00'
          }
        ],
        description: `Foundations of Financial Engineering
WorldQuant University · 8 Graduate Credits · August 2026

The first two courses of WorldQuant University's MSc in Financial Engineering, taken as a stackable graduate credential. Together they establish the institutional context of financial markets and the data and mathematical infrastructure that quantitative finance is built on.

Financial Markets (MScFE 560 — 4 credits)
An introduction to professional finance as a system: markets, products, participants, and regulation, and the activities that run through them — trading, financing, brokering, pricing, hedging, optimizing, and managing risk.
• Credit risk and financing — the mathematics of present and forward value, cash-flow discounting, return and volatility measurement, credit risk factors
• Securitization and structured credit — collateral pools, LTV and debt-to-income statistics, the mortgage-to-MBS pipeline, moral hazard and the regulatory response
• Rates, equity, and derivatives — instrument types across asset classes, share valuation, derivative terminology, function, valuation basics, and the specific risks each instrument carries
• Market structure — buy side versus sell side, brokers, traders, market makers, asset managers; concentration and liquidity risk
• Model failure and crisis — how sound models produce catastrophic outcomes when their assumptions stop holding

Financial Data (MScFE 600 — 4 credits)
The engineering and quantitative core: sourcing, validating, transforming, and extracting signal from financial and alternative data.
• Data architecture and integrity — structured, semi-structured, and unstructured financial data; security identifiers (CUSIP, ISIN, SEDOL); transmission protocols (FIX, PTP); the four pillars of data quality; survivorship bias, corporate-action adjustment, and generic/rolled series
• Fixed income and curve construction — bootstrapping and fitting yield curves via piecewise cubic spline interpolation (avoiding Runge's phenomenon) and the Nelson-Siegel parameterization, including its calibration limits under structural regime shifts
• Linear algebra for finance — SVD and PCA from first principles: eigendecomposition, Cholesky factorization, full versus economy SVD and their memory/compute trade-offs, condition number and numerical stability, low-rank approximation under Eckart-Young, cumulative variance thresholds, and effective dimensionality via the participation ratio
• Return and risk analytics — simple versus log returns and time additivity, geometric versus arithmetic means, Sharpe, Treynor and Jensen's alpha, semivariance and downside risk, Expected Shortfall versus VaR and why ES yields a convex optimization surface, normality testing
• Market microstructure — tick data, VWAP, order-book mechanics, latent liquidity, market impact, spoofing detection
• Alternative data — text — vector semantics and the distributional hypothesis, TF-IDF and its limits, word2vec embeddings, cosine and Minkowski distances, domain-specific models (FinBERT), Locality-Sensitive Hashing and minhashing for similarity at scale, sentiment pipelines over social and search data
• Alternative data — news, geospatial, climate — GDELT tone and event data, Non-negative Matrix Factorization for topic modeling, remote sensing and Landsat band composition, NDVI, Geographically Weighted Regression, raster versus vector geodata
• Preprocessing and modeling at scale — robust scaling versus standardization, outlier detection, sparse matrix formats (CSR), regime detection with Hidden Markov Models, GARCH and hybrid volatility modeling, multi-factor risk models

Tooling: Python (NumPy, Pandas, SciPy, scikit-learn, GeoPandas, Folium), Jupyter
Assessment: graded module quizzes and collaborative group work projects.`
      },
      {
        id: 10,
        title: 'Applied Data Science Lab',
        institution: 'WorldQuant University',
        date: 'December 2026',
        badge: '/images/certifications/WQU/applied-data-science-lab.2.png',
        type: 'Programs & Specializations',
        programType: 'multiProject',
        achievements: [
          { label: '8 End-to-End Projects', color: '#0891b2' },
          { label: 'Applied Data Science', color: '#0d9488' }
        ],
        certificates: [
          {
            title: 'Certificate of Completion',
            url: '/images/certifications/WQU/AppliedDataScienceLab20261201-21-oc93qe.pdf',
            color: '#0891b2'
          },
          {
            title: 'Credly Verification',
            url: 'https://www.credly.com/badges/dabfcabb-dd08-49ef-8b8a-0fbea3bb9a12/public_url',
            color: '#FF6B00'
          }
        ],
        description: `Applied Data Science Lab
WorldQuant University · 8 End-to-End Projects · December 2026

A multi-month, hands-on certificate program by WorldQuant University covering applied machine learning and data engineering across 8 real-world datasets. Each end-to-end project includes four self-paced lessons and a programmatically graded assessment, with a 90% pass threshold.

Core Curriculum & 8 Applied Projects:
• Project 1 — Housing in Mexico: Tabular data ingestion and cleaning (CSV), geospatial and statistical exploratory data analysis (EDA), and correlation analysis of property pricing drivers.
• Project 2 — Apartment Sales in Buenos Aires: Predictive real estate valuation using Linear and Ridge Regression, scikit-learn imputation/encoding pipelines, and regularization to control overfitting.
• Project 3 — Air Quality in Nairobi: NoSQL data extraction from MongoDB (pymongo), time-series wrangling, and PM2.5 particulate forecasting with AR/ARMA models and hyperparameter tuning.
• Project 4 — Earthquake Damage in Nepal: Querying relational SQLite databases and building binary classification pipelines with Logistic Regression and Decision Trees to predict structural vulnerability.
• Project 5 — Bankruptcy in Poland: Linux command-line data workflows, handling severe class imbalance via resampling, and corporate distress classification with Random Forest and Gradient Boosting.
• Project 6 — Customer Segmentation in the US: Unsupervised clustering (K-Means, silhouette analysis) and dimensionality reduction via Principal Component Analysis (PCA) on consumer finance data.
• Project 7 — A/B Testing at WorldQuant University: Experimental design, chi-square statistical hypothesis testing, custom object-oriented Python ETL modules, and interactive data web applications.
• Project 8 — Volatility Forecasting in India: Financial market data ingestion via web APIs, SQLite persistence, GARCH volatility modeling, and serving predictions through a FastAPI microservice.

Tooling: Python (Pandas, NumPy, scikit-learn, statsmodels, arch, Matplotlib, Plotly, pymongo, SQLite, FastAPI), Jupyter, Linux CLI
Assessment: 8 end-to-end applied data science projects and automated notebook evaluations.`
      }
    ],
    exam: [
      {
        id: 1,
        title: 'ITEE Level-II: Fundamental Exam (FE)',
        institution: 'BANGLADESH IT-ENGINEERS EXAMINATION CENTER (BD-ITEC)',
        date: 'April 2024',
        badge: '/images/certifications/exam.png',
        type: 'Government Certification',
        achievements: [
          { label: 'Full-Passer', color: '#1278c7' },
          { label: 'Half-Passer', color: '#af3212' }
        ],
        certificates: [
          { title: 'April-2024 Govt. Issued Certificate', url: 'https://drive.google.com/file/d/17CRZu6sF3Qb2m7LtsFolYxNfXidBWLn9/view', color: '#1278c7' },
          { title: 'October-2023 Exam Result', url: 'http://bditec.gov.bd/wp-content/uploads/2023/11/ITEE-Exam-Result-Oct-2023.pdf', color: '#af3212' }
        ],
        description: 'Topics Covered: Programming, Logic, Data Structures (Lists/Arrays, Queues/Stacks, Trees/Graphs), Sorting/Searching, OOP, DevOps, Basic Linux, and Cyber Security.'
      }
    ],
    training: [
      {
        id: 2,
        title: 'Bangladesh-Japan ICT Engineers Training Program (B-JET): Basic Plus Course',
        institution: 'North South University | Bangladesh & University of Miyazaki | Japan',
        date: 'October 21, 2024 - December 6, 2024',
        logos: ['/images/certifications/B-JET/North_South_University_Monogram.png', '/images/certifications/B-JET/bjet_logo_circle.png', '/images/certifications/B-JET/uni_of_miyazaki_logo.png'],
        type: 'Professional Training',
        achievements: [
          { label: 'High Performance Award', color: '#D97706' },
          { label: 'Perfect Attendance (100%)', color: '#2f8d09' }
        ],
        certificates: [
          { title: 'Certificate of Completion', url: 'https://drive.google.com/open?id=1x-V-zQe5LnwtL-n6AGP6Ti44l8u8XXZT&usp=drive_fs', color: '#1278c7' },
          { title: 'Achievement & Attendance', url: 'https://drive.google.com/open?id=1wsLJOWurhBIjiZhLIwUXBedKkltYOwBY&usp=drive_fs', color: '#be4820' },
          { title: 'High Performance Award', url: 'https://drive.google.com/open?id=1x3L_MzQlBnP492MJhwqXSdAmVEc0JinW&usp=drive_fs', color: '#D97706' },
          { title: 'Perfect Attendance (100%)', url: 'https://drive.google.com/open?id=1x09AdXIFZpaxZ-AtYI-XwtBDaZ9Oc1dJ&usp=drive_fs', color: '#2f8d09' }
        ],
        description: 'N4 to N3 (partial) level Japanese Language Proficiency, Japanese Traditions and Business Ethics, IT skills including Design Pattern Techniques, Cloud computing, CI/CD pipelines. Created video contents introducing Bangladeshi culture, Developed Nihongo project with Takachiho High School students.'
      },
      {
        id: 3,
        title: 'Bangladesh-Japan ICT Engineers Training Program (B-JET): Basic Course',
        institution: 'North South University | Bangladesh & University of Miyazaki | Japan',
        date: 'June 3, 2024 - October 18, 2024',
        logos: ['/images/certifications/B-JET/North_South_University_Monogram.png', '/images/certifications/B-JET/bjet_logo_circle.png', '/images/certifications/B-JET/uni_of_miyazaki_logo.png'],
        type: 'Professional Training',
        achievements: [
          { label: 'Programming Contest Achievement', color: '#2c910d' }
        ],
        certificates: [
          { title: 'Confirmation of Completion', url: 'https://drive.google.com/open?id=1x8o4sFkMD6YH00XeKSht1LljpdYiObml&usp=drive_fs', color: '#1674bd' },
          { title: 'Certificate of Completion', url: 'https://drive.google.com/open?id=1wuc7B5WDs2vT4-BCSpj6SY47qvjWu_2N&usp=drive_fs', color: '#156bad' },
          { title: 'Achievement & Attendance', url: 'https://drive.google.com/open?id=1wtbXaA-bOIecHnhLysNNdFS574ynxzXB&usp=drive_fs', color: '#c04a23' },
          { title: 'Programming Contest Achievement', url: 'https://drive.google.com/open?id=1x6RLPKbnK5qdt_M4cWBQ9kDm4QcX4kah&usp=drive_fs', color: '#2c910d' }
        ],
        description: 'N5 to N4 level Japanese Language Proficiency, Japanese Culture and Business Manners, IT skills including Project Management techniques, Github collaboration, Developed a Full-Stack Online Learning Management System with Next.js, PostgreSQL and Microservice Architecture. Participated in B-JET Programming Contest.'
      }
    ],
    courses: [
      {
        id: 4,
        title: 'Prompt Engineering for ChatGPT',
        institution: 'Vanderbilt University',
        platform: 'Coursera',
        type: 'Online Course',
        logos: ['/images/certifications/chat-gpt.png', '/images/certifications/Coursera/vanderbilt-university-logo.png'],
        certificates: [{ title: 'Certificate of Completion', url: 'https://www.coursera.org/account/accomplishments/verify/8E4J77LNGANF', color: '#1278c7' }],
        description: 'Prompt engineering, Utilizing Large Language Models (LLMs) like ChatGPT, Crafting prompt patterns, Zero-shot, Few-shot tactics, structured generative format.'
      },
      {
        id: 5,
        title: 'Python for Everybody Specialization',
        institution: 'University of Michigan',
        platform: 'Coursera',
        type: 'Online Course',
        logos: ['/images/certifications/python.png', '/images/certifications/Coursera/Michigan_university_Logo..png'],
        certificates: [{ title: 'Certificate of Completion', url: 'https://www.coursera.org/account/accomplishments/specialization/AG6LT49T5QJR', color: '#1278c7' }],
        description: 'Fundamentals of Python, using databases with Python, accessing web data, data structures, DBMS, parsing JSON and XML, retrieving, processing, and visualizing data.'
      },
      {
        id: 6,
        title: 'IT Security: Defense against the digital dark arts',
        institution: 'Google',
        platform: 'Coursera',
        type: 'Online Course',
        logos: ['/images/certifications/cyber-security.png', '/images/certifications/Coursera/google_logo.png'],
        certificates: [{ title: 'Certificate of Completion', url: 'https://www.coursera.org/account/accomplishments/certificate/CGYEZ6PHJGNT', color: '#1278c7' }],
        description: 'Understanding encryption algorithms, authentication systems, differentiating between authentication and authorization, evaluating potential risks and security concepts.'
      },
      {
        id: 7,
        title: 'The Bits and Bytes of Computer Networking',
        institution: 'Google',
        platform: 'Coursera',
        type: 'Online Course',
        logos: ['/images/certifications/computer-network.png', '/images/certifications/Coursera/google_logo.png'],
        certificates: [{ title: 'Certificate of Completion', url: 'https://www.coursera.org/account/accomplishments/certificate/GZQZRYKBB7UQ', color: '#1278c7' }],
        description: 'Computer networks using five-layer model, TCP/IP communication, network troubleshooting, DNS and DHCP management, cloud computing concepts and storage solutions.'
      },
      {
        id: 8,
        title: 'Technical Support Fundamentals',
        institution: 'Google',
        platform: 'Coursera',
        type: 'Online Course',
        logos: ['/images/certifications/technical-support.png', '/images/certifications/Coursera/google_logo.png'],
        certificates: [{ title: 'Certificate of Completion', url: 'https://www.coursera.org/account/accomplishments/certificate/4NVYT3H9UKJR', color: '#1278c7' }],
        description: 'Foundational IT skills, understanding binary system, assembling computers, installing operating systems, problem-solving methodologies and communication skills.'
      }
    ]
  };

  const allCertifications = [...certData.programs, ...certData.exam, ...certData.training, ...certData.courses]
    .sort((a, b) => getCertificationTimestamp(b) - getCertificationTimestamp(a));
  const categories = [
    { value: 'All', label: t('certifications.filters.all') },
    { value: 'Programs & Specializations', label: t('certifications.categories.programs') },
    { value: 'Government Certification', label: t('certifications.categories.exam') },
    { value: 'Professional Training', label: t('certifications.categories.training') },
    { value: 'Online Course', label: t('certifications.categories.courses') }
  ];

  const filteredCertifications = allCertifications.filter(cert => {
    const matchesCategory = filter === 'All' || cert.type === filter;
    const query = searchTerm.toLowerCase();
    const localizedTitle = t(`items.certifications.items.${cert.id}.title`, cert.title).toLowerCase();
    const localizedDesc = t(`items.certifications.items.${cert.id}.description`, cert.description).toLowerCase();
    const matchesSearch = cert.title.toLowerCase().includes(query) ||
                         localizedTitle.includes(query) ||
                         cert.institution.toLowerCase().includes(query) ||
                         cert.description.toLowerCase().includes(query) ||
                         localizedDesc.includes(query);
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <SEO 
        title={t('seo.certifications.title')}
        description={t('seo.certifications.description')}
        keywords={t('seo.certifications.keywords')}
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
              <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t('certifications.title')}</h1>
              <p className="text-xl text-gray-100 mb-2">{t('certifications.subtitle')}</p>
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
                placeholder={t('common.searchCertifications', 'Search certifications...')}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 pl-12 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900 outline-none transition-all duration-300"
              />
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 text-xl" />
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-3 justify-center">
              {categories.map((category) => (
                <motion.button
                  key={category.value}
                  onClick={() => setFilter(category.value)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                    filter === category.value
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border-2 border-gray-200 dark:border-gray-700 hover:border-blue-400'
                  }`}
                >
                  {category.label}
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
            {t('certifications.showing', { filtered: filteredCertifications.length, total: allCertifications.length })}
          </motion.p>

          {/* Certifications Grid */}
          <div className="space-y-8">
            {filteredCertifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                id={`cert-${cert.id}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white dark:bg-gray-800/90 rounded-2xl shadow-lg dark:shadow-gray-950/50 overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 dark:border-gray-700/80 scroll-mt-24"
              >
                <div className="p-8">
                  {/* Type Badge */}
                  <span className="inline-block px-4 py-1 bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 rounded-full text-sm font-semibold mb-4 border border-transparent dark:border-blue-800/40">
                    {cert.programType ? t(`certifications.programTypes.${cert.programType}`) : cert.type}
                  </span>

                  {/* Title & Institution */}
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
                    {t(`items.certifications.items.${cert.id}.title`, cert.title)}
                  </h3>
                  <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold mb-2">{cert.institution}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                    {cert.date ? t(`items.certifications.items.${cert.id}.date`, cert.date) : null}
                  </p>

                  {/* Achievements badges (if exists) */}
                  {cert.achievements && (
                    <div className="mb-4 flex gap-2 flex-wrap">
                      {cert.achievements.map((achievement, i) => (
                        <div
                          key={i}
                          className="px-3 py-1 rounded-full text-xs font-semibold text-white inline-flex items-center gap-1 shadow-sm"
                          style={{ backgroundColor: achievement.color }}
                        >
                          <FaTrophy className="inline text-xs" />
                          <span>{t(`items.certifications.badges.${achievement.label}`, achievement.label)}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6 whitespace-pre-line">
                    {t(`items.certifications.items.${cert.id}.description`, cert.description)}
                  </p>

                  {/* Logos */}
                  {cert.logos && (
                    <div className="flex flex-wrap gap-4 mb-6">
                      {cert.logos.map((logo, idx) => (
                        <img key={idx} src={logo} alt="Logo" className="h-16 object-contain" />
                      ))}
                    </div>
                  )}

                  {/* Badge */}
                  {cert.badge && (
                    <div className="mb-6">
                      <img src={cert.badge} alt="Badge" className="h-24 object-contain" />
                    </div>
                  )}

                  {/* Certificates */}
                  <div className="flex flex-wrap gap-3">
                    {cert.certificates.map((certificate, idx) => {
                      const isCredly = certificate.title.toLowerCase().includes('credly') || certificate.url.includes('credly.com');
                      return (
                        <motion.a
                          key={idx}
                          href={certificate.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 px-5 py-2.5 text-white rounded-lg font-medium shadow-md hover:shadow-lg transition-all duration-300"
                          style={{ backgroundColor: certificate.color }}
                        >
                          {isCredly ? <SiCredly className="text-lg" /> : <FaCertificate className="text-lg" />}
                          <span>{t(`items.certifications.links.${certificate.title.replace(/\./g, '')}`, certificate.title)}</span>
                          <FaExternalLinkAlt className="text-xs opacity-75" />
                        </motion.a>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* No Results */}
          {filteredCertifications.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">No certifications found</h3>
              <p className="text-gray-600 dark:text-gray-400">Try adjusting your search or filter criteria</p>
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
};

export default CertificationsPage;

