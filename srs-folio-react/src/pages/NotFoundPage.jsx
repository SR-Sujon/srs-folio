import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaCompass } from 'react-icons/fa';
import SEO from '../components/SEO';
import { useLanguage } from '../contexts/LanguageContext';

const NotFoundPage = () => {
  const { t } = useLanguage();

  return (
    <>
      <SEO
        title={t('notFound.title', '404 - Page Not Found | SR Sujon')}
        description={t('notFound.message', 'The page you are looking for does not exist or may have been moved.')}
      />

      <section className="min-h-[70vh] flex items-center justify-center px-4 py-20 bg-gradient-to-b from-gray-50 via-white to-gray-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors duration-300">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-lg w-full text-center bg-white dark:bg-gray-900 rounded-3xl p-8 sm:p-12 shadow-xl dark:shadow-gray-950/60 border border-gray-100 dark:border-gray-800"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 mb-6">
            <FaCompass className="text-3xl" />
          </div>
          <p className="text-6xl sm:text-7xl font-extrabold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent mb-3">
            404
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white mb-3">
            {t('notFound.heading', 'Page Not Found')}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base mb-8 leading-relaxed">
            {t('notFound.message', 'The page you are looking for does not exist or may have been moved.')}
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-200"
          >
            <FaHome />
            <span>{t('notFound.backHome', 'Back to Home')}</span>
          </Link>
        </motion.div>
      </section>
    </>
  );
};

export default NotFoundPage;
