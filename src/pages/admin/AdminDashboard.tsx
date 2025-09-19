import React from 'react';
import AdminLayout from '../../components/AdminLayout';
import { Users, Lightbulb, TrendingUp, DollarSign, Eye, MessageCircle } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const stats = [
    { label: 'Total de Usuários', value: '5,247', icon: Users, color: 'bg-blue-500', change: '+12%' },
    { label: 'Ideias Publicadas', value: '1,234', icon: Lightbulb, color: 'bg-green-500', change: '+8%' },
    { label: 'Crescimento Mensal', value: '23%', icon: TrendingUp, color: 'bg-purple-500', change: '+5%' },
    { label: 'Revenue Total', value: 'R$ 142.3K', icon: DollarSign, color: 'bg-yellow-500', change: '+15%' },
  ];

  const recentActivity = [
    { user: 'Maria Silva', action: 'Publicou nova ideia', time: '2 min atrás', type: 'idea' },
    { user: 'João Santos', action: 'Se cadastrou na plataforma', time: '15 min atrás', type: 'user' },
    { user: 'Ana Costa', action: 'Recebeu 50 likes', time: '1 hora atrás', type: 'engagement' },
    { user: 'Carlos Lima', action: 'Comentou em uma ideia', time: '2 horas atrás', type: 'comment' },
    { user: 'Fernanda Oliveira', action: 'Atualizou perfil', time: '3 horas atrás', type: 'profile' },
  ];

  const topIdeas = [
    { title: 'App de Delivery Sustentável', author: 'Maria Silva', views: 890, likes: 127, comments: 23 },
    { title: 'Plataforma de Educação Gamificada', author: 'Ana Costa', views: 750, likes: 203, comments: 41 },
    { title: 'Marketplace de Produtos Artesanais', author: 'Pedro Almeida', views: 650, likes: 178, comments: 35 },
    { title: 'Sistema de Gestão para PMEs', author: 'Carlos Lima', views: 580, likes: 156, comments: 28 },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard Administrativo</h1>
          <p className="text-gray-600 mt-2">Visão geral da plataforma BIOBusiness</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <p className="text-sm text-green-600 mt-1">{stat.change} vs mês anterior</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Atividade Recente</h3>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    activity.type === 'idea' ? 'bg-green-100' :
                    activity.type === 'user' ? 'bg-blue-100' :
                    activity.type === 'engagement' ? 'bg-red-100' :
                    activity.type === 'comment' ? 'bg-yellow-100' :
                    'bg-purple-100'
                  }`}>
                    {activity.type === 'idea' && <Lightbulb className="h-4 w-4 text-green-600" />}
                    {activity.type === 'user' && <Users className="h-4 w-4 text-blue-600" />}
                    {activity.type === 'engagement' && <Eye className="h-4 w-4 text-red-600" />}
                    {activity.type === 'comment' && <MessageCircle className="h-4 w-4 text-yellow-600" />}
                    {activity.type === 'profile' && <Users className="h-4 w-4 text-purple-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                    <p className="text-sm text-gray-500">{activity.action}</p>
                  </div>
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Top Ideas */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Ideias em Destaque</h3>
            <div className="space-y-4">
              {topIdeas.map((idea, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 text-sm">{idea.title}</h4>
                  <p className="text-xs text-gray-500 mb-2">por {idea.author}</p>
                  <div className="flex items-center text-xs text-gray-500 space-x-4">
                    <span className="flex items-center">
                      <Eye className="h-3 w-3 mr-1" />
                      {idea.views}
                    </span>
                    <span className="flex items-center">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {idea.likes}
                    </span>
                    <span className="flex items-center">
                      <MessageCircle className="h-3 w-3 mr-1" />
                      {idea.comments}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
