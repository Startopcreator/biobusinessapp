import React from 'react';
import Layout from '../components/Layout';
import { useAuth } from '../contexts/AuthContext';
import { PlusCircle, TrendingUp, Users, Eye, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    { label: 'Ideias Publicadas', value: '3', icon: PlusCircle, color: 'bg-blue-500' },
    { label: 'Visualizações', value: '1,245', icon: Eye, color: 'bg-green-500' },
    { label: 'Likes Recebidos', value: '89', icon: Heart, color: 'bg-red-500' },
    { label: 'Seguidores', value: '34', icon: Users, color: 'bg-purple-500' },
  ];

  const recentIdeas = [
    {
      id: 1,
      title: 'App de Delivery Sustentável',
      status: 'Publicada',
      views: 890,
      likes: 127,
      comments: 23,
      date: '2025-01-10'
    },
    {
      id: 2,
      title: 'Plataforma de Educação Gamificada',
      status: 'Em análise',
      views: 234,
      likes: 45,
      comments: 8,
      date: '2025-01-08'
    },
    {
      id: 3,
      title: 'Marketplace de Produtos Artesanais',
      status: 'Rascunho',
      views: 0,
      likes: 0,
      comments: 0,
      date: '2025-01-05'
    }
  ];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Bem-vindo, {user?.name}!
          </h1>
          <p className="text-gray-600 mt-2">
            Aqui está um resumo da sua atividade no BIOBusiness.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Ideas */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Suas Ideias</h2>
                <Link
                  to="/submit-idea"
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                >
                  Nova Ideia
                </Link>
              </div>

              <div className="space-y-4">
                {recentIdeas.map((idea) => (
                  <div key={idea.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{idea.title}</h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        idea.status === 'Publicada' ? 'bg-green-100 text-green-800' :
                        idea.status === 'Em análise' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {idea.status}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500 space-x-4">
                      <span className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        {idea.views}
                      </span>
                      <span className="flex items-center">
                        <Heart className="h-4 w-4 mr-1" />
                        {idea.likes}
                      </span>
                      <span>{new Date(idea.date).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Ações Rápidas</h3>
              <div className="space-y-3">
                <Link
                  to="/submit-idea"
                  className="block w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center">
                    <PlusCircle className="h-5 w-5 text-green-600 mr-3" />
                    <span className="font-medium">Submeter Nova Ideia</span>
                  </div>
                </Link>
                <Link
                  to="/ideas"
                  className="block w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center">
                    <TrendingUp className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="font-medium">Explorar Ideias</span>
                  </div>
                </Link>
                <Link
                  to="/profile"
                  className="block w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-purple-600 mr-3" />
                    <span className="font-medium">Meu Perfil</span>
                  </div>
                </Link>
              </div>
            </div>

            {/* Activity Feed */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Atividade Recente</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                  <span className="text-gray-600">Sua ideia recebeu 12 novos likes</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                  <span className="text-gray-600">Novo comentário na sua ideia</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                  <span className="text-gray-600">3 novos seguidores</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
