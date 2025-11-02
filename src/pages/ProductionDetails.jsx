import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { useProjects } from '../context/ProjectContext';

const ProductionDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects } = useProjects();
  
  const project = projects.find(p => p.id === parseInt(id)) || projects[0];
  
  const [showEditModal, setShowEditModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showAlertsModal, setShowAlertsModal] = useState(false);
  const [showApproveModal, setShowApproveModal] = useState(false);
  const [approved, setApproved] = useState(false);
  
  const [projectData, setProjectData] = useState({
    model: project.name,
    responsible: 'Eng. Silva',
    deadline: '45',
    status: 'Em Produção',
    completion: project.progress
  });

  const [editData, setEditData] = useState({
    model: projectData.model,
    responsible: projectData.responsible,
    deadline: projectData.deadline
  });

  const [stages, setStages] = useState([
    { id: 1, name: 'Fuselagem', status: 'completed' },
    { id: 2, name: 'Asas', status: 'completed' },
    { id: 3, name: 'Motores', status: 'inProgress' },
    { id: 4, name: 'Sistemas', status: 'pending' },
    { id: 5, name: 'Testes', status: 'pending' },
  ]);

  const timeline = [
    { event: 'Início montagem', date: '18/06/2024', status: 'completed' },
    { event: 'Conclusão fuselagem', date: '20/06/2024', status: 'completed' },
    { event: 'Instalação motores', date: '10/12/2024', status: 'inProgress' },
    { event: 'Testes avionics', date: '05/12/2024', status: 'pending' },
  ];

  const alerts = [
    { type: 'critical', message: 'Material crítico em falta: Rebites 2mm', time: '2h atrás' },
    { type: 'warning', message: 'Atraso na entrega de painéis compósitos', time: '5h atrás' },
    { type: 'info', message: 'Manutenção programada equipamento A', time: '1 dia atrás' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'inProgress': return 'bg-blue-500';
      case 'pending': return 'bg-gray-300';
      default: return 'bg-gray-300';
    }
  };

  const getStatusIcon = (status) => {
    if (status === 'completed') return '✓';
    if (status === 'inProgress') return '◐';
    return '○';
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'critical': return 'bg-red-50 border-red-200 text-red-800';
      case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'info': return 'bg-blue-50 border-blue-200 text-blue-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const handleEdit = (e) => {
    e.preventDefault();
    setProjectData({
      ...projectData,
      model: editData.model,
      responsible: editData.responsible,
      deadline: editData.deadline
    });
    setShowEditModal(false);
  };

  const handleApprove = () => {
    setApproved(true);
    setProjectData({
      ...projectData,
      status: 'Aprovado',
      completion: 100
    });
    const updatedStages = stages.map(stage => ({ ...stage, status: 'completed' }));
    setStages(updatedStages);
    setShowApproveModal(false);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      
      <main className="mt-16 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-4 text-sm text-gray-600">
            <button onClick={() => navigate('/projects')} className="hover:text-blue-600">
              Projetos
            </button>
            <span className="mx-2">/</span>
            <span className="text-gray-800 font-medium">{projectData.model} - Produção</span>
          </div>

          {approved && (
            <div className="mb-6 bg-green-50 border-2 border-green-500 p-4 rounded-lg">
              <p className="text-green-800 font-semibold flex items-center">
                <span className="text-2xl mr-2">✓</span>
                Projeto Aprovado! Todas as etapas foram concluídas.
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-4 md:p-6 rounded-lg shadow">
                <div className="h-48 md:h-64 rounded-lg overflow-hidden mb-4">
                  <img 
                    src={project.image}
                    alt={projectData.model}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-gray-500 mb-1">Modelo</p>
                    <p className="font-semibold text-gray-800">{projectData.model}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">Status</p>
                    <p className={`font-semibold ${approved ? 'text-green-600' : 'text-blue-600'}`}>{projectData.status}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">Conclusão</p>
                    <p className="font-semibold text-gray-800">{projectData.completion}%</p>
                  </div>
                  <div>
                    <p className="text-gray-500 mb-1">Prazo</p>
                    <p className="font-semibold text-gray-800">{projectData.deadline} dias</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-gray-500 mb-1">Responsável</p>
                    <p className="font-semibold text-gray-800">{projectData.responsible}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-4 md:p-6 rounded-lg shadow">
                <h2 className="text-base md:text-lg font-semibold text-gray-800 mb-6">Etapas de Produção</h2>
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 md:gap-2">
                  {stages.map((stage, index) => (
                    <div key={stage.id} className="flex items-center md:flex-col md:items-center flex-1 w-full md:w-auto">
                      <div className={`w-12 h-12 md:w-16 md:h-16 rounded-full ${getStatusColor(stage.status)} flex items-center justify-center text-white text-xl md:text-2xl flex-shrink-0`}>
                        {getStatusIcon(stage.status)}
                      </div>
                      <div className="ml-4 md:ml-0 md:mt-2">
                        <p className="text-xs md:text-center text-gray-600 font-medium">{stage.name}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-4 md:p-6 rounded-lg shadow">
                <h2 className="text-base md:text-lg font-semibold text-gray-800 mb-4">Linha do Tempo</h2>
                <ul className="space-y-4">
                  {timeline.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <div className={`w-3 h-3 ${getStatusColor(item.status)} rounded-full mt-1 mr-3 flex-shrink-0`}></div>
                      <div>
                        <span className="text-sm text-gray-800 font-medium block">{item.event}</span>
                        <span className="text-xs text-gray-500">{item.date}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={() => {
                    setEditData({
                      model: projectData.model,
                      responsible: projectData.responsible,
                      deadline: projectData.deadline
                    });
                    setShowEditModal(true);
                  }}
                  className="w-full px-4 py-3 border border-gray-300 rounded hover:bg-gray-50 transition-colors font-medium text-gray-700 text-sm md:text-base"
                >
                  ✏️ Editar
                </button>
                <button 
                  onClick={() => setShowReportModal(true)}
                  className="w-full px-4 py-3 border border-gray-300 rounded hover:bg-gray-50 transition-colors font-medium text-gray-700 text-sm md:text-base"
                >
                  📊 Relatório
                </button>
                <button 
                  onClick={() => setShowAlertsModal(true)}
                  className="w-full px-4 py-3 border border-gray-300 rounded hover:bg-gray-50 transition-colors font-medium text-gray-700 text-sm md:text-base"
                >
                  ⚠️ Alertas ({alerts.length})
                </button>
                <button 
                  onClick={() => setShowApproveModal(true)}
                  disabled={approved}
                  className={`w-full px-4 py-3 rounded transition-colors font-medium text-sm md:text-base ${
                    approved 
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                      : 'bg-blue-600 text-white hover:bg-blue-700'
                  }`}
                >
                  {approved ? '✓ Aprovado' : '✓ Aprovar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Editar Projeto</h2>
            <form onSubmit={handleEdit}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Modelo</label>
                  <input
                    type="text"
                    value={editData.model}
                    onChange={(e) => setEditData({...editData, model: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Responsável</label>
                  <input
                    type="text"
                    value={editData.responsible}
                    onChange={(e) => setEditData({...editData, responsible: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Prazo (dias)</label>
                  <input
                    type="number"
                    value={editData.deadline}
                    onChange={(e) => setEditData({...editData, deadline: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Salvar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showReportModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Relatório de Produção</h2>
            <div className="space-y-4">
              <div className="border-b pb-4">
                <h3 className="font-semibold text-gray-800 mb-2">Informações Gerais</h3>
                <p className="text-sm text-gray-600">Projeto: {projectData.model}</p>
                <p className="text-sm text-gray-600">Status: {projectData.completion}% Concluído</p>
                <p className="text-sm text-gray-600">Responsável: {projectData.responsible}</p>
                <p className="text-sm text-gray-600">Prazo: {projectData.deadline} dias</p>
                <p className="text-sm text-gray-600">Data: {new Date().toLocaleDateString('pt-BR')}</p>
              </div>
              <div className="border-b pb-4">
                <h3 className="font-semibold text-gray-800 mb-2">Etapas Concluídas</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  {stages.map(stage => (
                    <li key={stage.id}>
                      {stage.status === 'completed' ? '✓' : stage.status === 'inProgress' ? '◐' : '○'} {stage.name} - {
                        stage.status === 'completed' ? '100%' : 
                        stage.status === 'inProgress' ? '60%' : '0%'
                      }
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Observações</h3>
                <p className="text-sm text-gray-600">
                  {approved 
                    ? 'Projeto aprovado e concluído com sucesso. Todas as etapas foram finalizadas conforme o planejado.'
                    : 'Projeto em andamento conforme o cronograma previsto. Atenção aos alertas críticos.'
                  }
                </p>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowReportModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
              >
                Fechar
              </button>
              <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                Baixar PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {showAlertsModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Alertas do Projeto</h2>
            <div className="space-y-3">
              {alerts.map((alert, index) => (
                <div key={index} className={`p-4 rounded-lg border ${getAlertColor(alert.type)}`}>
                  <p className="font-medium mb-1">{alert.message}</p>
                  <p className="text-xs opacity-75">{alert.time}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowAlertsModal(false)}
              className="w-full px-4 py-2 mt-6 border border-gray-300 rounded hover:bg-gray-50"
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      {showApproveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Aprovar Projeto</h2>
            <p className="text-gray-600 mb-6">
              Tem certeza que deseja aprovar este projeto? Esta ação marcará todas as etapas como concluídas e o projeto como finalizado.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowApproveModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
              >
                Cancelar
              </button>
              <button
                onClick={handleApprove}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Aprovar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductionDetails;
