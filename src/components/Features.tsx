import React from 'react';
import { Search, Users, Shield, Zap, Target, Globe } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Search,
      title: 'Descoberta Inteligente',
      description: 'Encontre ideias por categoria, investimento necessário, mercado-alvo e muito mais.',
      color: 'text-blue-600'
    },
    {
      icon: Users,
      title: 'Networking Empresarial',
      description: 'Conecte-se com co-fundadores, investidores e mentores para desenvolver seus projetos.',
      color: 'text-purple-600'
    },
    {
      icon: Shield,
      title: 'Proteção de Propriedade',
      description: 'Sistema seguro de registro e proteção de ideias com validação e timestamping.',
      color: 'text-green-600'
    },
    {
      icon: Zap,
      title: 'Validação Rápida',
      description: 'Teste suas ideias com a comunidade e receba feedback valioso em tempo real.',
      color: 'text-yellow-600'
    },
    {
      icon: Target,
      title: 'Análise de Mercado',
      description: 'Ferramentas integradas para análise de viabilidade e potencial de mercado.',
      color: 'text-red-600'
    },
    {
      icon: Globe,
      title: 'Alcance Global',
      description: 'Expanda seus negócios para mercados internacionais com nossa rede global.',
      color: 'text-indigo-600'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tudo que você precisa para{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              empreender
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Nossa plataforma oferece todas as ferramentas necessárias para transformar 
            suas ideias em negócios de sucesso.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <feature.icon className={`h-12 w-12 ${feature.color} mb-6`} />
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
