import React, { useState } from 'react';
import Layout from '../components/Layout';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-hot-toast';
import { Upload, X, Plus, DollarSign, Calendar, Users, Target } from 'lucide-react';
import ReactQuill from 'react-quill';
import 'quill/dist/quill.snow.css';

const schema = yup.object({
  title: yup.string().min(5, 'Título deve ter pelo menos 5 caracteres').required('Título é obrigatório'),
  shortDescription: yup.string().min(20, 'Descrição curta deve ter pelo menos 20 caracteres').required('Descrição curta é obrigatória'),
  category: yup.string().required('Categoria é obrigatória'),
  investment: yup.string().required('Investimento necessário é obrigatório'),
  timeline: yup.string().required('Prazo de desenvolvimento é obrigatório'),
  market: yup.string().min(50, 'Descrição do mercado deve ter pelo menos 50 caracteres').required('Mercado-alvo é obrigatório'),
  team: yup.string().required('Equipe necessária é obrigatória'),
  revenue: yup.string().min(30, 'Modelo de receita deve ter pelo menos 30 caracteres').required('Modelo de receita é obrigatório'),
});

type IdeaForm = yup.InferType<typeof schema>;

const SubmitIdea: React.FC = () => {
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState<File[]>([]);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<IdeaForm>({
    resolver: yupResolver(schema)
  });

  const categories = [
    'Tecnologia', 'Saúde', 'Educação', 'E-commerce', 'Sustentabilidade',
    'Social', 'Alimentação', 'Turismo', 'Finanças', 'Entretenimento',
    'Automobilismo', 'Imobiliário', 'Energia', 'Agricultura', 'Logística'
  ];

  const investmentRanges = [
    'Até R$ 10.000',
    'R$ 10.000 - R$ 50.000',
    'R$ 50.000 - R$ 100.000',
    'R$ 100.000 - R$ 500.000',
    'R$ 500.000 - R$ 1.000.000',
    'Acima de R$ 1.000.000'
  ];

  const timelineOptions = [
    '1-3 meses',
    '3-6 meses',
    '6-12 meses',
    '1-2 anos',
    'Mais de 2 anos'
  ];

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim()) && tags.length < 10) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(event.target.files || []);
    if (files.length + selectedFiles.length <= 5) {
      setFiles([...files, ...selectedFiles]);
    } else {
      toast.error('Máximo de 5 arquivos permitidos');
    }
  };

  const removeFile = (indexToRemove: number) => {
    setFiles(files.filter((_, index) => index !== indexToRemove));
  };

  const onSubmit = async (data: IdeaForm) => {
    if (!description.trim()) {
      toast.error('Descrição detalhada é obrigatória');
      return;
    }

    try {
      // Simular envio da ideia
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const ideaData = {
        ...data,
        description,
        tags,
        files: files.map(file => file.name),
        submittedAt: new Date().toISOString()
      };

      console.log('Ideia submetida:', ideaData);
      
      toast.success('Ideia submetida com sucesso! Aguarde a análise da nossa equipe.');
      
      // Reset form
      reset();
      setDescription('');
      setTags([]);
      setFiles([]);
      
    } catch (error) {
      toast.error('Erro ao submeter ideia. Tente novamente.');
    }
  };

  const modules = {
    toolbar: [
      [{ 'header': [1, 2, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{'list': 'ordered'}, {'list': 'bullet'}, {'indent': '-1'}, {'indent': '+1'}],
      ['link', 'image'],
      ['clean']
    ],
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Compartilhe sua{' '}
            <span className="bg-gradient-to-r from-green-500 to-green-600 bg-clip-text text-transparent">
              Ideia Inovadora
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transforme sua visão em realidade. Publique sua ideia e conecte-se com 
            empreendedores, investidores e profissionais qualificados.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg border border-gray-200">
          <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-8">
            {/* Informações Básicas */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Target className="h-5 w-5 mr-2 text-green-600" />
                Informações Básicas
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Título da Ideia *
                  </label>
                  <input
                    {...register('title')}
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Ex: App de delivery sustentável para cidades pequenas"
                  />
                  {errors.title && (
                    <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Categoria *
                  </label>
                  <select
                    {...register('category')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Selecione uma categoria</option>
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição Curta *
                </label>
                <textarea
                  {...register('shortDescription')}
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Resumo da sua ideia em poucas linhas para atrair interesse..."
                />
                {errors.shortDescription && (
                  <p className="mt-1 text-sm text-red-600">{errors.shortDescription.message}</p>
                )}
              </div>
            </div>

            {/* Descrição Detalhada */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Descrição Detalhada *
              </h3>
              <div className="border border-gray-300 rounded-lg">
                <ReactQuill
                  theme="snow"
                  value={description}
                  onChange={setDescription}
                  modules={modules}
                  placeholder="Descreva sua ideia em detalhes: problema que resolve, solução proposta, diferenciais, tecnologia envolvida, etc..."
                  style={{ minHeight: '200px' }}
                />
              </div>
            </div>

            {/* Aspectos Financeiros e Técnicos */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <DollarSign className="h-5 w-5 mr-2 text-green-600" />
                Aspectos Financeiros e Técnicos
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Investimento Necessário *
                  </label>
                  <select
                    {...register('investment')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Selecione a faixa de investimento</option>
                    {investmentRanges.map((range) => (
                      <option key={range} value={range}>
                        {range}
                      </option>
                    ))}
                  </select>
                  {errors.investment && (
                    <p className="mt-1 text-sm text-red-600">{errors.investment.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prazo de Desenvolvimento *
                  </label>
                  <select
                    {...register('timeline')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  >
                    <option value="">Selecione o prazo</option>
                    {timelineOptions.map((timeline) => (
                      <option key={timeline} value={timeline}>
                        {timeline}
                      </option>
                    ))}
                  </select>
                  {errors.timeline && (
                    <p className="mt-1 text-sm text-red-600">{errors.timeline.message}</p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Modelo de Receita *
                </label>
                <textarea
                  {...register('revenue')}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  placeholder="Como pretende monetizar esta ideia? (Ex: assinaturas, comissões, vendas, publicidade...)"
                />
                {errors.revenue && (
                  <p className="mt-1 text-sm text-red-600">{errors.revenue.message}</p>
                )}
              </div>
            </div>

            {/* Mercado e Equipe */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <Users className="h-5 w-5 mr-2 text-green-600" />
                Mercado e Equipe
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mercado-Alvo *
                  </label>
                  <textarea
                    {...register('market')}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Descreva seu público-alvo, tamanho de mercado, concorrentes, oportunidades..."
                  />
                  {errors.market && (
                    <p className="mt-1 text-sm text-red-600">{errors.market.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Equipe Necessária *
                  </label>
                  <textarea
                    {...register('team')}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Que tipo de profissionais você precisa? (Ex: desenvolvedor, designer, marketeiro, co-fundador...)"
                  />
                  {errors.team && (
                    <p className="mt-1 text-sm text-red-600">{errors.team.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Tags e Palavras-chave
              </h3>
              
              <div className="space-y-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="Adicione tags para facilitar a descoberta..."
                    maxLength={20}
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    disabled={tags.length >= 10}
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                    >
                      {tag}
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="text-green-600 hover:text-green-800"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </span>
                  ))}
                </div>
                
                <p className="text-sm text-gray-500">
                  {tags.length}/10 tags adicionadas
                </p>
              </div>
            </div>

            {/* File Upload */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Anexos (Opcional)
              </h3>
              
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-500 transition-colors">
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-2">
                    Arraste arquivos aqui ou clique para selecionar
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    PDF, PNG, JPG até 10MB (máximo 5 arquivos)
                  </p>
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.png,.jpg,.jpeg"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors cursor-pointer inline-block"
                  >
                    Selecionar Arquivos
                  </label>
                </div>

                {files.length > 0 && (
                  <div className="space-y-2">
                    {files.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg">
                        <span className="text-sm text-gray-700">{file.name}</span>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center pt-6 border-t border-gray-200">
              <button
                type="submit"
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-12 py-4 rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all transform hover:scale-105"
              >
                Publicar Ideia
              </button>
            </div>
          </form>
        </div>

        <div className="mt-8 bg-blue-50 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            💡 Dicas para uma boa ideia
          </h3>
          <ul className="text-blue-800 space-y-1 text-sm">
            <li>• Seja claro e específico sobre o problema que sua ideia resolve</li>
            <li>• Destaque os diferenciais competitivos da sua solução</li>
            <li>• Forneça dados e evidências quando possível</li>
            <li>• Use tags relevantes para facilitar a descoberta</li>
            <li>• Anexe documentos que complementem sua apresentação</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default SubmitIdea;
