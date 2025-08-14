import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProjects } from '../../actions/projectActions';

const Home = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { text: 'En Revisión', color: 'bg-yellow-100 text-yellow-800 border border-yellow-200' },
      approved: { text: 'Aprobado', color: 'bg-green-100 text-green-800 border border-green-200' },
      rejected: { text: 'Rechazado', color: 'bg-red-100 text-red-800 border border-red-200' },
      cancelled: { text: 'Cancelado', color: 'bg-gray-100 text-gray-800 border border-gray-200' }
    };

    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`status-badge ${config.color}`}>
        {config.text}
      </span>
    );
  };

  const getBudgetCount = (budgets) => {
    return budgets.length;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-refinance-blue"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <div className="mb-6">
          <div className="w-24 h-24 bg-refinance-blue rounded-full flex items-center justify-center mx-auto shadow-lg">
            <span className="text-white font-bold text-3xl">R</span>
          </div>
        </div>
        <h1 className="text-4xl font-bold text-warm-gray-800 mb-4">
          Proyectos
        </h1>
        <p className="text-xl text-warm-gray-600 max-w-2xl mx-auto">
          Administra y supervisa los proyectos de ReFinance para maximizar el impacto en las comunidades
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div key={project.id} className="card group">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-semibold text-warm-gray-800 line-clamp-2 group-hover:text-refinance-blue transition-colors">
                {project.title}
              </h3>
              {getStatusBadge(project.status)}
            </div>
            
            <div className="space-y-3 mb-4">
              <div>
                <p className="text-sm text-warm-gray-500 mb-1">
                  <span className="font-medium">Beneficiarios:</span>
                </p>
                <p className="text-warm-gray-700 font-medium">{project.beneficiaries}</p>
                <p className="text-warm-gray-600 text-sm mt-1 leading-relaxed">
                  {project.beneficiaryDetails}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-warm-gray-500 mb-1">
                  <span className="font-medium">Presupuestos:</span>
                </p>
                <p className="text-warm-gray-700">
                  {getBudgetCount(project.budgets)} propuestas de proveedores
                </p>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <Link
                to={`/project/${project.id}`}
                className="btn-primary text-sm"
              >
                Ver Más
              </Link>
              
              {project.status === 'pending' && (
                <div className="flex space-x-2">
                  <button className="bg-green-100 hover:bg-green-200 text-green-800 text-xs px-3 py-1 rounded-lg transition-colors border border-green-200">
                    Aprobar
                  </button>
                  <button className="bg-red-100 hover:bg-red-200 text-red-800 text-xs px-3 py-1 rounded-lg transition-colors border border-red-200">
                    Rechazar
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {projects.length === 0 && (
        <div className="text-center py-12">
          <div className="text-warm-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-warm-gray-800 mb-2">No hay proyectos</h3>
          <p className="text-warm-gray-500">Comienza creando tu primer proyecto para ReFinance.</p>
        </div>
      )}
    </div>
  );
};

export default Home; 