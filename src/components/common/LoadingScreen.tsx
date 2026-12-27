import { FaSpinner } from 'react-icons/fa';

function LoadingScreen() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-screen items-center justify-center bg-brand-cream"
    >
      <FaSpinner className="h-10 w-10 animate-spin text-brand-primary" aria-hidden="true" />
      <span className="sr-only">Cargando contenido, por favor espere</span>
    </div>
  );
}

export default LoadingScreen;
