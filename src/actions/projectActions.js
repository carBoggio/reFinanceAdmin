// Mock data for projects
const mockProjects = [
  {
    id: 1,
    title: "Educación Digital Rural",
    beneficiaries: "500 estudiantes",
    beneficiaryDetails: "Estudiantes de escuelas rurales que recibirán acceso a tecnología educativa, computadoras y capacitación digital",
    objectives: [
      "Implementar 10 laboratorios de computación en escuelas rurales",
      "Capacitar a 50 docentes en tecnologías educativas",
      "Reducir la brecha digital en un 40% en comunidades rurales"
    ],
    budgets: [
      {
        id: 1,
        name: "presupuesto_proveedor1",
        file: "https://example.com/presupuesto_proveedor1_educacion.xlsx",
        provider: "TechEdu Solutions",
        wallet: "GABCDEF1234567890abcdefghijklmnopqrstuvwxyz",
        selected: false
      },
      {
        id: 2,
        name: "presupuesto_proveedor2",
        file: "https://example.com/presupuesto_proveedor2_educacion.xlsx",
        provider: "Digital Rural",
        wallet: "GBCDEFG2345678901bcdefghijklmnopqrstuvwxyz",
        selected: false
      },
      {
        id: 3,
        name: "presupuesto_proveedor3",
        file: "https://example.com/presupuesto_proveedor3_educacion.xlsx",
        provider: "EduTech Pro",
        wallet: "GCDEFGH3456789012cdefghijklmnopqrstuvwxyz",
        selected: false
      }
    ],
    selectedProvider: null,
    campaign: null
  },
  {
    id: 2,
    title: "Agua Potable Comunitaria",
    beneficiaries: "122 familias (300 personas)",
    beneficiaryDetails: "Familias rurales que recibirán acceso a agua potable limpia y segura, mejorando su salud y calidad de vida",
    objectives: [
      "Construir 3 pozos de agua potable",
      "Instalar sistema de distribución de agua",
      "Capacitar a la comunidad en mantenimiento"
    ],
    budgets: [
      {
        id: 1,
        name: "presupuesto_proveedor1",
        file: "https://example.com/presupuesto_proveedor1_agua.xlsx",
        provider: "WaterWorks Inc",
        wallet: "GABCDEF1234567890abcdefghijklmnopqrstuvwxyz",
        selected: false
      },
      {
        id: 2,
        name: "presupuesto_proveedor2",
        file: "https://example.com/presupuesto_proveedor2_agua.xlsx",
        provider: "CleanWater Solutions",
        wallet: "GBCDEFG2345678901bcdefghijklmnopqrstuvwxyz",
        selected: false
      }
    ],
    selectedProvider: null,
    campaign: null
  },
  {
    id: 3,
    title: "Energía Solar Residencial",
    beneficiaries: "800 hogares",
    beneficiaryDetails: "Hogares que recibirán paneles solares para reducir costos de energía y contribuir a la sostenibilidad ambiental",
    objectives: [
      "Instalar paneles solares en 200 viviendas",
      "Reducir costos de energía en un 60%",
      "Capacitar en mantenimiento de sistemas solares"
    ],
    budgets: [
      {
        id: 1,
        name: "presupuesto_proveedor1",
        file: "https://example.com/presupuesto_proveedor1_solar.xlsx",
        provider: "SolarTech",
        wallet: "GABCDEF1234567890abcdefghijklmnopqrstuvwxyz",
        selected: false
      },
      {
        id: 2,
        name: "presupuesto_proveedor2",
        file: "https://example.com/presupuesto_proveedor2_solar.xlsx",
        provider: "GreenEnergy Pro",
        wallet: "GBCDEFG2345678901bcdefghijklmnopqrstuvwxyz",
        selected: false
      },
      {
        id: 3,
        name: "presupuesto_proveedor3",
        file: "https://example.com/presupuesto_proveedor3_solar.xlsx",
        provider: "SunPower Solutions",
        wallet: "GCDEFGH3456789012cdefghijklmnopqrstuvwxyz",
        selected: false
      }
    ],
    selectedProvider: null,
    campaign: null
  }
];

// Mock wallet de ReFinance
const REFINANCE_WALLET = "GREFINANCE1234567890abcdefghijklmnopqrstuvwxyz";

export const getProjects = async () => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockProjects), 500);
  });
};

export const getAllProjects = async () => {
  // Simulate API call - same as getProjects for now
  return new Promise((resolve) => {
    setTimeout(() => resolve(mockProjects), 500);
  });
};

export const getProjectById = async (id) => {
  const project = mockProjects.find(p => p.id === parseInt(id));
  return new Promise((resolve) => {
    setTimeout(() => resolve(project), 300);
  });
};

export const updateProjectStatus = async (id, status) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true, id, status }), 500);
  });
};

export const cancelProject = async (id) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true, id, status: 'cancelled' }), 500);
  });
};

export const selectProvider = async (projectId, providerId) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true, projectId, providerId }), 500);
  });
};

export const acceptProposal = async (projectId, providerId) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true, projectId, providerId }), 500);
  });
};

export const createCampaign = async (projectId, providerId, refinanceWallet, providerWallet) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => resolve({ 
      success: true, 
      projectId, 
      providerId,
      campaignId: `CAMP_${Date.now()}`,
      refinanceWallet,
      providerWallet,
      createdAt: new Date().toISOString()
    }), 500);
  });
};

export const deleteCampaign = async (projectId) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => resolve({ success: true, projectId }), 500);
  });
};

export const getRefinanceWallet = () => {
  return REFINANCE_WALLET;
}; 