import React from 'react';
import { useParams } from 'react-router-dom';
import Layout from '../components/Layout';
import { Heart, MessageCircle, Eye, User, Calendar, DollarSign, Clock, Users } from 'lucide-react';

const IdeaDetail: React.FC = () => {
  const { id } = useParams();

  // Mock data - em produção viria de uma API
  const idea = {
    id: 1,
    title: 'App de Delivery Sustentável',
    shortDescription: 'Plataforma de delivery que prioriza restaurantes locais e utiliza apenas embalagens biodegradáveis.',
    description: `
      <h3>Visão Geral</h3>
      <p>Nossa proposta é revolucionar o mercado de delivery criando uma plataforma que conecta consumidores conscientes com restaurantes locais comprometidos com a sustentabilidade.</p>
      
      <h3>Problema Identificado</h3>
      <p>O setor de delivery cresceu exponencialmente, mas trouxe consigo problemas ambientais significativos: excesso de embalagens plásticas, desperdício de comida e impacto no comércio local.</p>
      
      <h3>Solução Proposta</h3>
      <p>Desenvolvemos um aplicativo que prioriza restaurantes locais que utilizam embalagens 100% biodegradáveis e adotam práticas sustentáveis.</p>
      
      <h3>Diferenciais Competitivos</h3>
      <ul>
        <li>Sistema de pontuação de sustentabilidade para restaurantes</li>
        <li>Programa de fidelidade verde para consumidores</li>
        <li>Parcerias com fornecedores de embalagens ecológicas</li>
        <li>Logística otimizada para reduzir emissões</li>
      </ul>
    `,
    category: 'Sustentabilidade',
    investment: 'R$ 50.000 - R$ 100.000',
    timeline: '6-12 meses',
    market: 'Nosso foco inicial são cidades de médio porte (100k-500k habitantes) onde há maior senso de comunidade e preocupação ambiental. O mercado de delivery no Brasil movimenta R$ 15 bilhões anuais.',
    team: 'Buscamos co-fundador com experiência em tecnologia, desenvolvedor mobile, especialista em marketing digital e advisor com experiência no setor alimentício.',
    revenue: 'Comissão de 8-12% sobre pedidos, taxas de entrega dinâmicas, assinaturas premium para restaurantes e parcerias com fornecedores sustentáveis.',
    author: {
      name: 'Maria Silva',
      avatar: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/100x100.png',
      bio: 'Empreendedora serial com 8 anos de experiência no setor alimentício',
      ideas: 3,
      followers: 147
    },
    date: '2025-01-10',
    likes: 127,
    comments: 23,
    views: 890,
    image: 'https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/800x400.png',
    tags: ['Delivery', 'Sustentabilidade', 'Mobile App', 'Meio Ambiente', 'Startup']
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center text-sm text-gray-500 mb-4">
            <span>Ideas</span>
            <span className="mx-2">/</span>
            <span>{idea.category}</span>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{idea.title}</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {idea.title}
          </h1>
          
          <p className="text-xl text-gray-600 mb-6">
            {idea.shortDescription}
          </p>

          <div className="flex items-center space-x-6 text-sm text-gray-500 mb-6">
            <div className="flex items-center">
              <Eye className="h-4 w-4 mr-1" />
              {idea.views} visualizações
            </div>
            <div className="flex items-center">
              <Heart className="h-4 w-4 mr-1" />
              {idea.likes} likes
            </div>
            <div className="flex items-center">
              <MessageCircle className="h-4 w-4 mr-1" />
              {idea.comments} comentários
            </div>
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              {new Date(idea.date).toLocaleDateString('pt-BR')}
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-6">
            {idea.tags.map((tag, index) => (
              <span 
                key={index}
                className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Hero Image */}
            <div className="rounded-xl overflow-hidden">
              <img 
                src={idea.image} 
                alt={idea.title}
                className="w-full h-64 object-cover"
              />
            </div>

            {/* Description */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Descrição Detalhada</h2>
              <div 
                className="prose prose-lg max-w-none text-gray-700"
                dangerouslySetInnerHTML={{ __html: idea.description }}
              />
            </div>

            {/* Market & Revenue */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Mercado-Alvo</h3>
                <p className="text-gray-700">{idea.market}</p>
              </div>
              
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Modelo de Receita</h3>
                <p className="text-gray-700">{idea.revenue}</p>
              </div>
            </div>

            {/* Team Needed */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Equipe Necessária</h3>
              <p className="text-gray-700">{idea.team}</p>
            </div>

            {/* Comments Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Comentários ({idea.comments})</h3>
              
              <div className="space-y-4 mb-6">
                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-start space-x-3">
                    <img 
                      src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/40x40.png" 
                      alt="João Santos"
                      className="h-10 w-10 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-medium text-gray-900">João Santos</span>
                        <span className="text-sm text-gray-500">há 2 horas</span>
                      </div>
                      <p className="text-gray-700">
                        Ideia muito interessante! Já existe algum estudo de viabilidade econômica 
                        para as embalagens biodegradáveis? Gostaria de saber mais sobre os custos.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="border-b border-gray-200 pb-4">
                  <div className="flex items-start space-x-3">
                    <img 
                      src="https://img-wrapper.vercel.app/image?url=https://img-wrapper.vercel.app/image?url=https://placehold.co/40x40.png" 
                      alt="Ana Costa"
                      className="h-10 w-10 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="font-medium text-gray-900">Ana Costa</span>
                        <span className="text-sm text-gray-500">há 5 horas</span>
                      </div>
                      <p className="text-gray-700">
                        Parabéns pela iniciativa! Como consumidora consciente, adoraria ter essa 
                        opção na minha cidade. Vocês já pensaram em parcerias com ONGs ambientais?
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <textarea
                  placeholder="Deixe seu comentário ou pergunta..."
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                  Comentar
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Author Info */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Autor</h3>
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src={idea.author.avatar} 
                  alt={idea.author.name}
                  className="h-12 w-12 rounded-full"
                />
                <div>
                  <h4 className="font-medium text-gray-900">{idea.author.name}</h4>
                  <p className="text-sm text-gray-500">{idea.author.bio}</p>
                </div>
              </div>
              
              <div className="flex justify-between text-sm text-gray-500 mb-4">
                <span>{idea.author.ideas} ideias</span>
                <span>{idea.author.followers} seguidores</span>
              </div>
              
              <div className="space-y-2">
                <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                  Seguir
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                  Enviar Mensagem
                </button>
              </div>
            </div>

            {/* Project Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Detalhes do Projeto</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-gray-600">
                    <DollarSign className="h-4 w-4 mr-2" />
                    <span className="text-sm">Investimento</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{idea.investment}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span className="text-sm">Prazo</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{idea.timeline}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-gray-600">
                    <Users className="h-4 w-4 mr-2" />
                    <span className="text-sm">Categoria</span>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{idea.category}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Ações</h3>
              
              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-2 px-4 rounded-lg hover:from-green-600 hover:to-green-700 transition-all">
                  Demonstrar Interesse
                </button>
                
                <button className="w-full flex items-center justify-center border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                  <Heart className="h-4 w-4 mr-2" />
                  Curtir ({idea.likes})
                </button>
                
                <button className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                  Compartilhar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default IdeaDetail;
