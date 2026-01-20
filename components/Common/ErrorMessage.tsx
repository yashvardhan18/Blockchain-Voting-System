import React from "react";

interface ErrorMessageProps {
  message: string;
  onDismiss?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({ message, onDismiss }) => {
  return (
    <div className="alert-danger relative" role="alert">
      <span className="block sm:inline">{message}</span>
      {onDismiss && (
        <button
          type="button"
          className="absolute right-2 top-2 rounded-lg p-2 text-rose-700/80 hover:bg-rose-100 hover:text-rose-900 transition-colors"
          onClick={onDismiss}
          aria-label="Dismiss"
        >
          <svg className="h-5 w-5" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
            <path d="M14.348 14.849a1.2 1.2 0 0 1-1.697 0L10 11.819l-2.651 3.029a1.2 1.2 0 1 1-1.697-1.697l2.758-3.15-2.759-3.152a1.2 1.2 0 1 1 1.697-1.697L10 8.183l2.651-3.031a1.2 1.2 0 1 1 1.697 1.697l-2.758 3.152 2.758 3.15a1.2 1.2 0 0 1 0 1.698z"/>
          </svg>
        </button>
      )}
    </div>
  );
};
