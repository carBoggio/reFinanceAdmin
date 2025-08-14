import { useState } from 'react';
import { createCampaign, getRefinanceWallet } from '../actions/projectActions';

const ApproveCampaignButton = ({ project, selectedProvider, onCampaignCreated }) => {
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [confirmCheckbox, setConfirmCheckbox] = useState(false);

  const handleCreateCampaign = async () => {
    if (!confirmCheckbox) return;
    
    setLoading(true);
    try {
      const refinanceWallet = getRefinanceWallet();
      const result = await createCampaign(
        project.id, 
        selectedProvider.id, 
        refinanceWallet, 
        selectedProvider.wallet
      );
      
      if (result.success) {
        onCampaignCreated(result);
        setShowModal(false);
        setConfirmCheckbox(false);
      }
    } catch (error) {
      console.error('Error creating campaign:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!selectedProvider) return null;

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="btn-primary w-full bg-green-600 hover:bg-green-700"
      >
        Aprobar Campaña
      </button>

      {/* Campaign Creation Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <h3 className="text-xl font-semibold text-warm-gray-800">
                Crear Nueva Campaña
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-warm-gray-400 hover:text-warm-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Campaign Details */}
            <div className="space-y-4 mb-6">
              <div className="bg-earth-50 p-4 rounded-lg border border-earth-200">
                <h4 className="font-semibold text-warm-gray-800 mb-2">Detalles de la Campaña</h4>
                <div className="space-y-2 text-sm text-warm-gray-700">
                  <p><span className="font-medium">Proyecto:</span> {project.title}</p>
                  <p><span className="font-medium">Proveedor:</span> {selectedProvider.provider}</p>
                  <p><span className="font-medium">Beneficiarios:</span> {project.beneficiaries}</p>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-800 mb-2">Wallets para la Campaña</h4>
                <div className="space-y-2 text-sm text-blue-700">
                  <p><span className="font-medium">Wallet ReFinance:</span> {getRefinanceWallet()}</p>
                  <p><span className="font-medium">Wallet Proveedor:</span> {selectedProvider.wallet}</p>
                </div>
              </div>

              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-yellow-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
                  </svg>
                  <div>
                    <h4 className="font-medium text-yellow-800">Información Importante</h4>
                    <p className="text-sm text-yellow-700 mt-1">
                      Al crear esta campaña, se establecerá la conexión entre ReFinance y el proveedor seleccionado. 
                      Los fondos se transferirán a través de la blockchain de Stellar.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Confirmation */}
            <div className="flex items-center space-x-2 mb-6">
              <input
                type="checkbox"
                id="confirm-campaign"
                checked={confirmCheckbox}
                onChange={(e) => setConfirmCheckbox(e.target.checked)}
                className="rounded border-earth-300 text-refinance-blue focus:ring-refinance-blue"
              />
              <label htmlFor="confirm-campaign" className="text-sm text-warm-gray-700">
                Confirmo que quiero crear esta campaña con el proveedor seleccionado
              </label>
            </div>

            {/* Actions */}
            <div className="flex space-x-3">
              <button
                onClick={() => setShowModal(false)}
                className="btn-secondary flex-1"
              >
                Cancelar
              </button>
              <button
                onClick={handleCreateCampaign}
                disabled={!confirmCheckbox || loading}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed bg-green-600 hover:bg-green-700"
              >
                {loading ? 'Creando...' : 'Crear Campaña'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ApproveCampaignButton; 