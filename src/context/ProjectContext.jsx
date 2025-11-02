import React, { createContext, useState, useContext } from 'react';

const ProjectContext = createContext();

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjects must be used within ProjectProvider');
  }
  return context;
};

export const ProjectProvider = ({ children }) => {
  const aircraftImages = [
    // Links verificados do Unsplash - apenas aviões confirmados
    'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&h=600&fit=crop&q=80', // Boeing 737 - confirmado
    'https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800&h=600&fit=crop&q=80', // Airbus - confirmado
    'https://images.unsplash.com/photo-1490381333658-7dd8539e7ec0?w=800&h=600&fit=crop&q=80', // Avião decolando - confirmado
    'https://images.unsplash.com/photo-1474302770737-173ee21bab63?w=800&h=600&fit=crop&q=80', // Jato voando - confirmado
    'https://images.unsplash.com/photo-1594897030264-ab7d87efc473?w=800&h=600&fit=crop&q=80', // Avião comercial - confirmado
    'https://images.unsplash.com/photo-1569629743817-70d8db6c323b?w=800&h=600&fit=crop&q=80', // Jato regional - confirmado
    'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800&h=600&fit=crop&q=80', // Avião no céu - confirmado
    'https://s2-casaejardim.glbimg.com/wUF8K-ANEYR4DegfWOT4Coi4Jfw=/0x0:1400x854/888x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_a0b7e59562ef42049f4e191fe476fe7d/internal_photos/bs/2023/8/o/js5puzTRKSflyjPAMBWg/diferenca-entre-aviao-que-atravessa-o-pais-e-um-que-viaja-pelo-oceano-impressiona-a-web2.jpeg', // Avião - imagem real
    'https://images.unsplash.com/photo-1513584684227-cea0c6ff6888?w=800&h=600&fit=crop&q=80', // Avião na pista - confirmado
    'https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=800&h=600&fit=crop&q=80' // Avião em voo - confirmado
  ];

  const [projects, setProjects] = useState([
    {
      id: 1,
      name: 'Boeing 737 MAX',
      model: 'Boeing 737 MAX',
      progress: 75,
      image: aircraftImages[0], // ✅ Boeing 737
      createdAt: '2024-01-15',
      status: 'normal',
      efficiency: 88,
      alerts: 1
    },
    {
      id: 2,
      name: 'Embraer E195',
      model: 'Embraer E195',
      progress: 45,
      image: aircraftImages[7],
      createdAt: '2024-02-20',
      status: 'alert',
      efficiency: 72,
      alerts: 3
    },
    {
      id: 3,
      name: 'Cessna Citation',
      model: 'Cessna Citation X',
      progress: 90,
      image: aircraftImages[3], // ✅ Jato voando
      createdAt: '2024-03-10',
      status: 'normal',
      efficiency: 95,
      alerts: 0
    },
    {
      id: 4,
      name: 'Airbus A320',
      model: 'Airbus A320neo',
      progress: 30,
      image: aircraftImages[1], // ✅ Airbus
      createdAt: '2024-04-05',
      status: 'alert',
      efficiency: 65,
      alerts: 2
    },
    {
      id: 5,
      name: 'Gulfstream G650',
      model: 'Gulfstream G650ER',
      progress: 65,
      image: aircraftImages[6], // ✅ Avião no céu
      createdAt: '2024-05-12',
      status: 'normal',
      efficiency: 82,
      alerts: 1
    },
    {
      id: 6,
      name: 'Bombardier Global',
      model: 'Bombardier Global 7500',
      progress: 55,
      image: aircraftImages[5], // ✅ Jato regional
      createdAt: '2024-06-18',
      status: 'normal',
      efficiency: 78,
      alerts: 0
    },
  ]);

  const addProject = (project) => {
    const newId = Math.max(...projects.map(p => p.id), 0) + 1;
    const randomImage = aircraftImages[Math.floor(Math.random() * aircraftImages.length)];

    const newProject = {
      id: newId,
      name: project.name,
      model: project.model,
      progress: parseInt(project.progress) || 0,
      image: randomImage,
      createdAt: new Date().toISOString().split('T')[0],
      status: parseInt(project.alerts) > 2 ? 'alert' : 'normal',
      efficiency: parseInt(project.efficiency) || 0,
      alerts: parseInt(project.alerts) || 0
    };

    setProjects([...projects, newProject]);
  };

  const getDashboardMetrics = () => {
    const totalAircraft = projects.length;
    const avgCompletion = Math.round(projects.reduce((sum, p) => sum + p.progress, 0) / projects.length);
    const avgEfficiency = Math.round(projects.reduce((sum, p) => sum + p.efficiency, 0) / projects.length);
    const totalAlerts = projects.reduce((sum, p) => sum + p.alerts, 0);

    return {
      totalAircraft,
      avgCompletion,
      efficiency: avgEfficiency,
      alerts: totalAlerts
    };
  };

  const getChartData = () => {
    const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
    const monthCounts = {};

    months.forEach(month => {
      monthCounts[month] = 0;
    });

    projects.forEach(project => {
      const date = new Date(project.createdAt);
      const monthIndex = date.getMonth();
      const monthName = months[monthIndex];
      monthCounts[monthName]++;
    });

    const currentMonth = new Date().getMonth();
    const chartMonths = months.slice(Math.max(0, currentMonth - 5), currentMonth + 1);

    return chartMonths.map(month => ({
      month,
      value: monthCounts[month] || 0,
      label: `${monthCounts[month] || 0} aeronaves`
    }));
  };

  return (
    <ProjectContext.Provider value={{
      projects,
      setProjects,
      addProject,
      getDashboardMetrics,
      getChartData
    }}>
      {children}
    </ProjectContext.Provider>
  );
};
