import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProjectById, cancelProject, updateProjectStatus, selectProvider, deleteCampaign } from '../../actions/projectActions';
import CopyWallet from '../../components/CopyWallet';
import ApproveCampaignButton from '../../components/ApproveCampaignButton';

const Project = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [confirmCheckbox, setConfirmCheckbox] = useState(false);
  const [selectedProviderId, setSelectedProviderId] = useState(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const data = await getProjectById(id);
        setProject(data);
        setSelectedProviderId(data.selectedProvider);
      } catch (error) {
        console.error('Error fetching project:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id]);

  const handleCancelProject = async () => {
    if (!confirmCheckbox) return;
    
    try {
      await cancelProject(id);
      setProject({ ...project, status: 'cancelled' });
      setShowCancelModal(false);
      setConfirmCheckbox(false);
    } catch (error) {
      console.error('Error cancelling project:', error);
    }
  };

  const handleProviderSelection = async (providerId) => {
    try {
      await selectProvider(project.id, providerId);
      setSelectedProviderId(providerId);
      setProject({ ...project, selectedProvider: providerId });
    } catch (error) {
      console.error('Error selecting provider:', error);
    }
  };

  const handleDeleteCampaign = async () => {
    try {
      await deleteCampaign(project.id);
      setProject({ ...project, campaign: null });
    } catch (error) {
      console.error('Error deleting campaign:', error);
    }
  };

  const handleCampaignCreated = (campaignData) => {
    setProject({ ...project, campaign: campaignData });
  };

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

  const getSelectedProvider = () => {
    if (!selectedProviderId) return null;
    return project.budgets.find(budget => budget.id === selectedProviderId);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-refinance-blue"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-warm-gray-800 mb-4">Proyecto no encontrado</h2>
        <Link to="/" className="btn-primary">
          Volver al Inicio
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <Link to="/" className="text-refinance-blue hover:text-blue-600 mb-4 inline-block transition-colors">
            ← Volver al Inicio
          </Link>
          <h1 className="text-3xl font-bold text-warm-gray-800">{project.title}</h1>
          <div className="flex items-center space-x-4 mt-2">
            {getStatusBadge(project.status)}
            <span className="text-warm-gray-500">ID: {project.id}</span>
          </div>
        </div>

        {/* Action Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 rounded-lg hover:bg-earth-100 transition-colors"
          >
            <svg className="w-6 h-6 text-warm-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-earth-200 py-2 z-10">
              {project.status === 'approved' && (
                <button
                  onClick={() => setShowCancelModal(true)}
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  Cancelar y Devolver Fondos
                </button>
              )}
              {project.status === 'cancelled' && (
                <button
                  onClick={() => updateProjectStatus(project.id, 'pending')}
                  className="block w-full text-left px-4 py-2 text-sm text-yellow-600 hover:bg-yellow-50 transition-colors"
                >
                  Poner en Revisión
                </button>
              )}
              {project.campaign && (
                <button
                  onClick={handleDeleteCampaign}
                  className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                >
                  Eliminar Campaña
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Project Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Beneficiarios */}
          <div className="card">
            <h3 className="text-lg font-semibold text-warm-gray-800 mb-4">Beneficiarios</h3>
            <div className="space-y-3">
              <p className="text-warm-gray-700 text-lg font-medium">{project.beneficiaries}</p>
              <p className="text-warm-gray-600 text-sm leading-relaxed">{project.beneficiaryDetails}</p>
            </div>
          </div>

          {/* Objetivos SMART */}
          <div className="card">
            <h3 className="text-lg font-semibold text-warm-gray-800 mb-4">Objetivos SMART</h3>
            <ul className="space-y-2">
              {project.objectives.map((objective, index) => (
                <li key={index} className="flex items-start space-x-2">
                  <span className="text-refinance-blue mt-1">•</span>
                  <span className="text-warm-gray-700">{objective}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Presupuestos */}
          <div className="card">
            <h3 className="text-lg font-semibold text-warm-gray-800 mb-4">Presupuestos de Proveedores</h3>
            <div className="space-y-2">
              {project.budgets.map((budget) => (
                <div 
                  key={budget.id} 
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                    selectedProviderId === budget.id 
                      ? 'border-refinance-blue bg-blue-50' 
                      : 'border-earth-200 bg-earth-50 hover:border-earth-300 hover:bg-earth-100'
                  }`}
                  onClick={() => handleProviderSelection(budget.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full border-2 ${
                        selectedProviderId === budget.id 
                          ? 'border-refinance-blue bg-refinance-blue' 
                          : 'border-earth-300'
                      }`}>
                        {selectedProviderId === budget.id && (
                          <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                        )}
                      </div>
                      <div>
                        <a
                          href={budget.file}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-2 text-refinance-blue hover:text-blue-600 transition-colors font-medium"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          <span>{budget.name}</span>
                        </a>
                        <p className="text-sm text-warm-gray-600 mt-1">{budget.provider}</p>
                      </div>
                    </div>
                    
                    <div className="text-sm text-warm-gray-500">
                      {selectedProviderId === budget.id ? 'Seleccionado' : 'Hacer clic para seleccionar'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Wallets de Proveedores */}
          {project.budgets.some(b => b.wallet) && (
            <div className="card">
              <h3 className="text-lg font-semibold text-warm-gray-800 mb-4">Wallets de Proveedores</h3>
              <div className="space-y-3">
                {project.budgets
                  .filter(budget => budget.wallet)
                  .map((budget) => (
                    <CopyWallet 
                      key={budget.id} 
                      wallet={budget.wallet} 
                      provider={budget.provider} 
                    />
                  ))}
              </div>
            </div>
          )}

          {/* Proveedor Seleccionado y Botón Aprobar Campaña */}
          {selectedProviderId && getSelectedProvider() && (
            <div className="card bg-blue-50 border-blue-200">
              <h3 className="text-lg font-semibold text-blue-800 mb-4">Proveedor Seleccionado</h3>
              <div className="space-y-3">
                <p className="text-blue-700">
                  <span className="font-medium">Proveedor:</span> {getSelectedProvider().provider}
                </p>
                <p className="text-blue-700">
                  <span className="font-medium">Wallet:</span> {getSelectedProvider().wallet}
                </p>
                
                {project.status === 'pending' && !project.campaign && (
                  <ApproveCampaignButton
                    project={project}
                    selectedProvider={getSelectedProvider()}
                    onCampaignCreated={handleCampaignCreated}
                  />
                )}

                {project.campaign && (
                  <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                    <p className="text-green-800 text-sm font-medium">
                      ✓ Campaña creada exitosamente
                    </p>
                    <p className="text-green-700 text-xs mt-1">
                      ID: {project.campaign.campaignId}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Cancel Project Modal */}
      {showCancelModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4 shadow-xl">
            <h3 className="text-lg font-semibold text-warm-gray-800 mb-4">
              Confirmar Cancelación
            </h3>
            <p className="text-warm-gray-600 mb-4">
              ¿Estás seguro de que quieres cancelar este proyecto y devolver los fondos? Esta acción no se puede deshacer.
            </p>
            
            <div className="flex items-center space-x-2 mb-4">
              <input
                type="checkbox"
                id="confirm-cancel"
                checked={confirmCheckbox}
                onChange={(e) => setConfirmCheckbox(e.target.checked)}
                className="rounded border-earth-300 text-refinance-blue focus:ring-refinance-blue"
              />
              <label htmlFor="confirm-cancel" className="text-sm text-warm-gray-700">
                Confirmo que quiero cancelar este proyecto
              </label>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => setShowCancelModal(false)}
                className="btn-secondary flex-1"
              >
                Cancelar
              </button>
              <button
                onClick={handleCancelProject}
                disabled={!confirmCheckbox}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Project; 