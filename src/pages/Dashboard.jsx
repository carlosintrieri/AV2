import React from 'react';
import Header from '../components/Header';
import { useProjects } from '../context/ProjectContext';

const Dashboard = () => {
  const { getDashboardMetrics, getChartData } = useProjects();
  const metrics = getDashboardMetrics();
  const chartData = getChartData();

  const metricsDisplay = [
    { label: 'Aeronaves em Produção', value: metrics.totalAircraft, color: 'bg-blue-500', icon: '✈️' },
    { label: 'Taxa de Conclusão', value: `${metrics.avgCompletion}%`, color: 'bg-green-500', icon: '✓' },
    { label: 'Eficiência Operacional', value: `${metrics.efficiency}%`, color: 'bg-purple-500', icon: '⚡' },
    { label: 'Alertas Ativos', value: metrics.alerts, color: 'bg-red-500', icon: '⚠️' },
  ];

  const activities = [
    { text: 'Nova montagem Boeing 737 iniciada', date: '18/06/2024', type: 'success' },
    { text: 'Conclusão da fuselagem Embraer E195', date: '20/06/2024', type: 'success' },
    { text: 'Instalação de motores Airbus A320', date: '10/12/2024', type: 'progress' },
    { text: 'Testes de avionics Cessna Citation', date: '05/12/2024', type: 'progress' },
    { text: 'Alerta: Material crítico em falta', date: '30/10/2024', type: 'alert' },
  ];

  const maxValue = Math.max(...chartData.map(d => d.value));

  const getActivityColor = (type) => {
    switch (type) {
      case 'success': return 'bg-green-500';
      case 'progress': return 'bg-blue-500';
      case 'alert': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header />
      
      <main className="mt-16 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">Dashboard - Visão Geral</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
            {metricsDisplay.map((metric, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-gray-600 text-sm">{metric.label}</p>
                  <span className="text-2xl">{metric.icon}</span>
                </div>
                <p className="text-3xl md:text-4xl font-bold text-blue-600">{metric.value}</p>
              </div>
            ))}
          </div>

          <div className="bg-white p-4 md:p-6 rounded-lg shadow mb-6">
            <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-6">
              Gráfico de Produção - Últimos 6 Meses
            </h2>
            <div className="overflow-x-auto">
              <div className="min-w-[400px] flex items-end justify-around h-64 border-b-2 border-l-2 border-gray-300 px-4">
                {chartData.map((data, index) => {
                  const height = (data.value / maxValue) * 90;
                  return (
                    <div key={index} className="flex flex-col items-center flex-1 mx-2">
                      <div className="relative w-full flex flex-col items-center justify-end h-full">
                        <div className="absolute -top-8 text-sm font-semibold text-blue-600">
                          {data.value}
                        </div>
                        <div
                          className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg hover:from-blue-700 hover:to-blue-500 transition-all cursor-pointer"
                          style={{ height: `${height}%` }}
                        ></div>
                      </div>
                      <p className="text-xs md:text-sm text-gray-600 mt-3 font-medium">{data.month}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="mt-4 text-center text-sm text-gray-500">
              Aeronaves produzidas por mês
            </div>
          </div>

          <div className="bg-white p-4 md:p-6 rounded-lg shadow">
            <h2 className="text-lg md:text-xl font-semibold text-gray-800 mb-4">Atividades Recentes</h2>
            <ul className="space-y-4">
              {activities.map((activity, index) => (
                <li key={index} className="flex items-start hover:bg-gray-50 p-3 rounded transition-colors">
                  <div className={`w-3 h-3 ${getActivityColor(activity.type)} rounded-full mt-1.5 mr-3 flex-shrink-0`}></div>
                  <div className="flex-1">
                    <span className="text-gray-800 font-medium block">{activity.text}</span>
                    <span className="text-sm text-gray-500">{activity.date}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
