import React from 'react';
import { Heart, MessageCircle, Eye, DollarSign, Calendar, User } from 'lucide-react';

const IdeaGallery: React.FC = () => {
  const ideas = [
    {
      id: 1,
      title: 'App de Delivery Sustentável',
      description: 'Plataforma de delivery que prioriza restaurantes locais e utiliza apenas embalagens biodegradáveis.',
      category: 'Sustentabilidade',
      investment: 'R$ 50.000',
      author: 'Maria Silva',
      date: '2025-01-10',
      likes: 127,
      comments: 23,
      views: 890,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/400x250.png',
      tags: ['Delivery', 'Sustentabilidade', 'Mobile App']
    },
    {
      id: 2,
      title: 'Marketplace de Serviços para Idosos',
      description: 'Conecta profissionais especializados em cuidados com idosos às famílias que precisam desses serviços.',
      category: 'Saúde',
      investment: 'R$ 80.000',
      author: 'João Santos',
      date: '2025-01-09',
      likes: 89,
      comments: 15,
      views: 542,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/400x250.png',
      tags: ['Saúde', 'Marketplace', 'Cuidados']
    },
    {
      id: 3,
      title: 'Plataforma de Educação Gamificada',
      description: 'Sistema de aprendizado que transforma conteúdo educacional em jogos interativos para crianças.',
      category: 'Educação',
      investment: 'R$ 120.000',
      author: 'Ana Costa',
      date: '2025-01-08',
      likes: 203,
      comments: 41,
      views: 1250,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/400x250.png',
      tags: ['Educação', 'Gamificação', 'Crianças']
    },
    {
      id: 4,
      title: 'Sistema de Gestão para Pequenos Negócios',
      description: 'ERP simplificado e acessível especificamente projetado para microempreendedores.',
      category: 'Tecnologia',
      investment: 'R$ 200.000',
      author: 'Carlos Lima',
      date: '2025-01-07',
      likes: 156,
      comments: 28,
      views: 723,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/400x250.png',
      tags: ['ERP', 'Pequenos Negócios', 'SaaS']
    },
    {
      id: 5,
      title: 'Rede Social para Pets',
      description: 'Plataforma social onde donos de pets podem compartilhar momentos, encontrar serviços e conectar-se.',
      category: 'Social',
      investment: 'R$ 75.000',
      author: 'Fernanda Oliveira',
      date: '2025-01-06',
      likes: 94,
      comments: 19,
      views: 467,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/400x250.png',
      tags: ['Pets', 'Rede Social', 'Mobile']
    },
    {
      id: 6,
      title: 'Marketplace de Produtos Artesanais',
      description: 'E-commerce especializado em produtos artesanais brasileiros com foco na valorização dos artesãos.',
      category: 'E-commerce',
      investment: 'R$ 100.000',
      author: 'Pedro Almeida',
      date: '2025-01-05',
      likes: 178,
      comments: 35,
      views: 981,
      image: 'https://img-wrapper.vercel.app/image?url=https://placehold.co/400x250.png',
      tags: ['Artesanato', 'E-commerce', 'Cultura']
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ideias em{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Destaque
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Descubra as ideias mais promissoras da nossa comunidade de empreendedores.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ideas.map((idea) => (
            <div 
              key={idea.id}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative">
                <img 
                  src={idea.image} 
                  alt={idea.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {idea.category}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {idea.investment}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {idea.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {idea.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {idea.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded-md text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-1" />
                    {idea.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {new Date(idea.date).toLocaleDateString('pt-BR')}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <button className="flex items-center text-gray-500 hover:text-red-500 transition-colors">
                    <Heart className="h-5 w-5 mr-1" />
                    {idea.likes}
                  </button>
                  <button className="flex items-center text-gray-500 hover:text-blue-500 transition-colors">
                    <MessageCircle className="h-5 w-5 mr-1" />
                    {idea.comments}
                  </button>
                  <div className="flex items-center text-gray-500">
                    <Eye className="h-5 w-5 mr-1" />
                    {idea.views}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all">
            Ver Todas as Ideias
          </button>
        </div>
      </div>
    </section>
  );
};

export default IdeaGallery;
