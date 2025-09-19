import React from 'react';
import Layout from '../components/Layout';
import IdeaGallery from '../components/IdeaGallery';

const Ideas: React.FC = () => {
  return (
    <Layout>
      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Explore{' '}
              <span className="bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent">
                Ideias Inovadoras
              </span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Descubra as melhores oportunidades de negócio compartilhadas por nossa comunidade
            </p>
          </div>
        </div>
        <IdeaGallery />
      </div>
    </Layout>
  );
};

export default Ideas;
