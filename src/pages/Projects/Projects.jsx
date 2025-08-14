import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProjects } from '../../actions/projectActions';

const Projects = () => {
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
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.text}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-refinance-blue"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-warm-gray-800">Proyectos</h1>
          <p className="text-warm-gray-600 mt-2">Gestiona todos los proyectos de la plataforma</p>
        </div>
        <Link 
          to="/" 
          className="btn-primary"
        >
          Volver al Inicio
        </Link>
      </div>

      {/* Projects Grid */}
      {projects.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-warm-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-warm-gray-900 mb-2">No hay proyectos</h3>
          <p className="text-warm-gray-500">Comienza creando el primer proyecto.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-semibold text-warm-gray-800 line-clamp-2">
                  {project.title}
                </h3>
                {getStatusBadge(project.status)}
              </div>
              
              <div className="space-y-3 mb-4">
                <p className="text-warm-gray-600 text-sm line-clamp-2">
                  {project.beneficiaryDetails}
                </p>
                
                <div className="flex items-center text-sm text-warm-gray-500">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {project.beneficiaries}
                </div>

                <div className="flex items-center text-sm text-warm-gray-500">
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  {project.budgets.length} presupuesto{project.budgets.length !== 1 ? 's' : ''}
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-xs text-warm-gray-500">ID: {project.id}</span>
                <Link 
                  to={`/project/${project.id}`}
                  className="btn-secondary text-sm"
                >
                  Ver Detalles
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects; 