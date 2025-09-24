import { MdDeleteOutline } from "react-icons/md";

interface DeleteModalProps {
  title: string;
  isLoading: boolean;
  handleCancelDelete: () => void;
  handleConfirmDelete: () => void;
}

export const DeleteModal = ({
  title,
  isLoading,
  handleCancelDelete,
  handleConfirmDelete
}: DeleteModalProps) => {
  return (
    <div className="fixed inset-0 bg-black/30 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-sm w-full mx-4">
        <div className="p-6">
          <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-red-100 rounded-full">
            <MdDeleteOutline className="w-6 h-6 text-red-600" />
          </div>
          
          <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">
            Delete Todo
          </h3>
          
          <p className="text-gray-600 text-center mb-4">
            Are you sure you want to delete "<b>{title}</b>"? This action cannot be undone.
          </p>

          <div className="flex gap-3 justify-end">
            <button
              onClick={handleCancelDelete}
              disabled={isLoading}
              className="px-4 py-2 hover:cursor-pointer text-gray-700 bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmDelete}
              disabled={isLoading}
              className="px-4 py-2 hover:cursor-pointer bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              {isLoading ? (
                            <>
                                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                            </>
                        ) : (
                            'Delete'
                        )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};