import React, { useState } from 'react';
import Header from '../components/Header';

const Resources = () => {
  const [activeTab, setActiveTab] = useState('materials');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAddSupplierModal, setShowAddSupplierModal] = useState(false);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [showAddEquipmentModal, setShowAddEquipmentModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [newMaterial, setNewMaterial] = useState({ name: '', qty: '', supplier: '', status: 'OK' });
  const [newSupplier, setNewSupplier] = useState({ name: '', category: '', contact: '', rating: '5' });
  const [newMember, setNewMember] = useState({ name: '', role: '', status: 'Ativo', projects: '0' });
  const [newEquipment, setNewEquipment] = useState({ name: '', maintenance: '', status: 'Operacional', usage: '0' });

  const [materials, setMaterials] = useState([
    { name: 'Alumínio 2024', qty: '1600kg', status: 'OK', supplier: 'AlcatMetal' },
    { name: 'Titânio Grau 5', qty: '250kg', status: 'BAIXO', supplier: 'TitanSuply' },
    { name: 'Painéis Compósitos', qty: '85un', status: 'OK', supplier: 'HexaCorp' },
    { name: 'Rebites 2mm', qty: '12k', status: 'CRÍTICO', supplier: 'Naversen' },
    { name: 'Fios Elétricos', qty: '35km', status: 'OK', supplier: 'CableTech' },
    { name: 'Trem de Pouso', qty: '2un', status: 'OK', supplier: 'Messier' },
  ]);

  const [suppliers, setSuppliers] = useState([
    { name: 'AlcatMetal', category: 'Metais', contact: 'contato@alcatmetal.com', rating: 5 },
    { name: 'TitanSuply', category: 'Metais', contact: 'vendas@titansuply.com', rating: 4 },
    { name: 'HexaCorp', category: 'Compósitos', contact: 'info@hexacorp.com', rating: 5 },
    { name: 'Naversen', category: 'Ferragens', contact: 'comercial@naversen.com', rating: 4 },
    { name: 'CableTech', category: 'Elétricos', contact: 'suporte@cabletech.com', rating: 5 },
    { name: 'Messier', category: 'Componentes', contact: 'sales@messier.com', rating: 5 },
  ]);

  const [team, setTeam] = useState([
    { name: 'Eng. João Silva', role: 'Gerente de Produção', status: 'Ativo', projects: 5 },
    { name: 'Maria Santos', role: 'Engenheira Aeronáutica', status: 'Ativo', projects: 3 },
    { name: 'Pedro Oliveira', role: 'Técnico de Montagem', status: 'Ativo', projects: 4 },
    { name: 'Ana Costa', role: 'Controladora de Qualidade', status: 'Ativo', projects: 6 },
    { name: 'Carlos Ferreira', role: 'Engenheiro de Sistemas', status: 'Férias', projects: 2 },
    { name: 'Lucia Almeida', role: 'Técnica de Testes', status: 'Ativo', projects: 3 },
  ]);

  const [equipment, setEquipment] = useState([
    { name: 'CNC 5 Eixos', status: 'Operacional', maintenance: '15/11/2024', usage: '85%' },
    { name: 'Prensa Hidráulica', status: 'Operacional', maintenance: '20/11/2024', usage: '70%' },
    { name: 'Máquina de Solda', status: 'Manutenção', maintenance: '01/11/2024', usage: '0%' },
    { name: 'Torno Industrial', status: 'Operacional', maintenance: '10/11/2024', usage: '92%' },
    { name: 'Fresadora', status: 'Operacional', maintenance: '25/11/2024', usage: '78%' },
    { name: 'Compressor', status: 'Operacional', maintenance: '05/12/2024', usage: '65%' },
  ]);

  const alerts = [
    'Titânio Baixo',
    'Rebites Críticos',
    'Compressor em 5K horas',
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'OK': return 'text-green-600 bg-green-50';
      case 'BAIXO': return 'text-yellow-600 bg-yellow-50';
      case 'CRÍTICO': return 'text-red-600 bg-red-50';
      case 'Operacional': return 'text-green-600 bg-green-50';
      case 'Manutenção': return 'text-yellow-600 bg-yellow-50';
      case 'Ativo': return 'text-green-600 bg-green-50';
      case 'Férias': return 'text-blue-600 bg-blue-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(rating);
  };

  const tabs = [
    { id: 'materials', label: 'Materiais' },
    { id: 'suppliers', label: 'Fornecedores' },
    { id: 'team', label: 'Equipe' },
    { id: 'equipment', label: 'Equipamentos' },
  ];

  const handleAddMaterial = (e) => {
    e.preventDefault();
    setMaterials([...materials, newMaterial]);
    setShowAddModal(false);
    setNewMaterial({ name: '', qty: '', supplier: '', status: 'OK' });
  };

  const handleAddSupplier = (e) => {
    e.preventDefault();
    setSuppliers([...suppliers, { ...newSupplier, rating: parseInt(newSupplier.rating) }]);
    setShowAddSupplierModal(false);
    setNewSupplier({ name: '', category: '', contact: '', rating: '5' });
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    setTeam([...team, { ...newMember, projects: parseInt(newMember.projects) }]);
    setShowAddMemberModal(false);
    setNewMember({ name: '', role: '', status: 'Ativo', projects: '0' });
  };

  const handleAddEquipment = (e) => {
    e.preventDefault();
    const formattedDate = new Date(newEquipment.maintenance).toLocaleDateString('pt-BR');
    setEquipment([...equipment, { 
      name: newEquipment.name, 
      status: newEquipment.status, 
      maintenance: formattedDate, 
      usage: `${newEquipment.usage}%` 
    }]);
    setShowAddEquipmentModal(false);
    setNewEquipment({ name: '', maintenance: '', status: 'Operacional', usage: '0' });
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'materials':
        return (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Material</th>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Qtd</th>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fornecedor</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {materials.map((material, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 md:px-6 py-4 text-sm text-gray-800">{material.name}</td>
                      <td className="px-4 md:px-6 py-4 text-sm text-gray-600">{material.qty}</td>
                      <td className="px-4 md:px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(material.status)}`}>
                          {material.status}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-4 text-sm text-gray-600">{material.supplier}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t">
              <button 
                onClick={() => setShowAddModal(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
              >
                + Adicionar Material
              </button>
            </div>
          </div>
        );

      case 'suppliers':
        return (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fornecedor</th>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Categoria</th>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Contato</th>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avaliação</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {suppliers.map((supplier, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 md:px-6 py-4 text-sm font-medium text-gray-800">{supplier.name}</td>
                      <td className="px-4 md:px-6 py-4 text-sm text-gray-600">{supplier.category}</td>
                      <td className="px-4 md:px-6 py-4 text-sm text-blue-600">{supplier.contact}</td>
                      <td className="px-4 md:px-6 py-4 text-sm">{renderStars(supplier.rating)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t">
              <button 
                onClick={() => setShowAddSupplierModal(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
              >
                + Adicionar Fornecedor
              </button>
            </div>
          </div>
        );

      case 'team':
        return (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Função</th>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Projetos</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {team.map((member, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 md:px-6 py-4 text-sm font-medium text-gray-800">{member.name}</td>
                      <td className="px-4 md:px-6 py-4 text-sm text-gray-600">{member.role}</td>
                      <td className="px-4 md:px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}>
                          {member.status}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-4 text-sm text-gray-600">{member.projects}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t">
              <button 
                onClick={() => setShowAddMemberModal(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
              >
                + Adicionar Membro
              </button>
            </div>
          </div>
        );

      case 'equipment':
        return (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px]">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Equipamento</th>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Manutenção</th>
                    <th className="px-4 md:px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Uso</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {equipment.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 md:px-6 py-4 text-sm font-medium text-gray-800">{item.name}</td>
                      <td className="px-4 md:px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                          {item.status}
                        </span>
                      </td>
                      <td className="px-4 md:px-6 py-4 text-sm text-gray-600">{item.maintenance}</td>
                      <td className="px-4 md:px-6 py-4">
                        <div className="flex items-center">
                          <div className="w-full bg-gray-200 rounded-full h-2 mr-2 max-w-[100px]">
                            <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{ width: item.usage }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-600">{item.usage}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t">
              <button 
                onClick={() => setShowAddEquipmentModal(true)}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium"
              >
                + Adicionar Equipamento
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      
      <main className="mt-16 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Gestão de Recursos</h1>

          <div className="flex flex-col lg:flex-row gap-6">
            <div className="flex-1">
              <div className="bg-white rounded-lg shadow mb-6">
                <div className="flex overflow-x-auto border-b">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 md:px-6 py-3 font-medium transition-colors whitespace-nowrap text-sm md:text-base ${
                        activeTab === tab.id
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-gray-600 hover:text-gray-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="p-4">
                  <input
                    type="text"
                    placeholder="Buscar..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              {renderTabContent()}
            </div>

            <div className="lg:w-80">
              <div className="bg-yellow-50 border-2 border-yellow-400 p-4 md:p-6 rounded-lg sticky top-20">
                <h2 className="text-base md:text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <span className="text-yellow-600 mr-2">⚠️</span>
                  Alertas de Estoque
                </h2>
                <ul className="space-y-3">
                  {alerts.map((alert, index) => (
                    <li key={index} className="text-sm text-gray-700 flex items-start bg-white p-3 rounded">
                      <span className="text-yellow-600 mr-2">⚠</span>
                      {alert}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modais */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Adicionar Material</h2>
            <form onSubmit={handleAddMaterial}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Material</label>
                  <input
                    type="text"
                    value={newMaterial.name}
                    onChange={(e) => setNewMaterial({...newMaterial, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantidade</label>
                  <input
                    type="text"
                    value={newMaterial.qty}
                    onChange={(e) => setNewMaterial({...newMaterial, qty: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Fornecedor</label>
                  <input
                    type="text"
                    value={newMaterial.supplier}
                    onChange={(e) => setNewMaterial({...newMaterial, supplier: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status do Estoque</label>
                  <select
                    value={newMaterial.status}
                    onChange={(e) => setNewMaterial({...newMaterial, status: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  >
                    <option value="OK">OK - Estoque Normal</option>
                    <option value="BAIXO">BAIXO - Atenção</option>
                    <option value="CRÍTICO">CRÍTICO - Urgente</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Adicionar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddSupplierModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Adicionar Fornecedor</h2>
            <form onSubmit={handleAddSupplier}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Fornecedor</label>
                  <input
                    type="text"
                    value={newSupplier.name}
                    onChange={(e) => setNewSupplier({...newSupplier, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Categoria</label>
                  <select
                    value={newSupplier.category}
                    onChange={(e) => setNewSupplier({...newSupplier, category: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="Metais">Metais</option>
                    <option value="Compósitos">Compósitos</option>
                    <option value="Ferragens">Ferragens</option>
                    <option value="Elétricos">Elétricos</option>
                    <option value="Componentes">Componentes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={newSupplier.contact}
                    onChange={(e) => setNewSupplier({...newSupplier, contact: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Avaliação (Estrelas)</label>
                  <select
                    value={newSupplier.rating}
                    onChange={(e) => setNewSupplier({...newSupplier, rating: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  >
                    <option value="1">⭐ 1 Estrela</option>
                    <option value="2">⭐⭐ 2 Estrelas</option>
                    <option value="3">⭐⭐⭐ 3 Estrelas</option>
                    <option value="4">⭐⭐⭐⭐ 4 Estrelas</option>
                    <option value="5">⭐⭐⭐⭐⭐ 5 Estrelas</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddSupplierModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Adicionar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddMemberModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Adicionar Membro</h2>
            <form onSubmit={handleAddMember}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome Completo</label>
                  <input
                    type="text"
                    value={newMember.name}
                    onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Função</label>
                  <select
                    value={newMember.role}
                    onChange={(e) => setNewMember({...newMember, role: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  >
                    <option value="">Selecione</option>
                    <option value="Gerente de Produção">Gerente de Produção</option>
                    <option value="Engenheiro Aeronáutico">Engenheiro Aeronáutico</option>
                    <option value="Técnico de Montagem">Técnico de Montagem</option>
                    <option value="Controlador de Qualidade">Controlador de Qualidade</option>
                    <option value="Engenheiro de Sistemas">Engenheiro de Sistemas</option>
                    <option value="Técnico de Testes">Técnico de Testes</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={newMember.status}
                    onChange={(e) => setNewMember({...newMember, status: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  >
                    <option value="Ativo">Ativo</option>
                    <option value="Férias">Férias</option>
                    <option value="Licença">Licença</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Número de Projetos Alocados</label>
                  <input
                    type="number"
                    min="0"
                    value={newMember.projects}
                    onChange={(e) => setNewMember({...newMember, projects: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddMemberModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Adicionar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showAddEquipmentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Adicionar Equipamento</h2>
            <form onSubmit={handleAddEquipment}>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome do Equipamento</label>
                  <input
                    type="text"
                    value={newEquipment.name}
                    onChange={(e) => setNewEquipment({...newEquipment, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Próxima Manutenção</label>
                  <input
                    type="date"
                    value={newEquipment.maintenance}
                    onChange={(e) => setNewEquipment({...newEquipment, maintenance: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={newEquipment.status}
                    onChange={(e) => setNewEquipment({...newEquipment, status: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    required
                  >
                    <option value="Operacional">Operacional</option>
                    <option value="Manutenção">Em Manutenção</option>
                    <option value="Parado">Parado</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Uso (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={newEquipment.usage}
                    onChange={(e) => setNewEquipment({...newEquipment, usage: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
                    placeholder="0-100"
                    required
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowAddEquipmentModal(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Adicionar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Resources;
