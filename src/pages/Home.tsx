import React from 'react';
import Layout from '../components/Layout';
import Hero from '../components/Hero';
import Features from '../components/Features';
import IdeaGallery from '../components/IdeaGallery';

const Home: React.FC = () => {
  return (
    <Layout>
      <Hero />
      <Features />
      <IdeaGallery />
    </Layout>
  );
};

export default Home;
