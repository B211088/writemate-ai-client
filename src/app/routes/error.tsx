import { useRouteError, isRouteErrorResponse } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();
  console.error(error);

  if (isRouteErrorResponse(error)) {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-red-50">
        <h1 className="text-3xl font-bold text-red-600">Oops!</h1>
        <p className="text-lg mt-2">Status: {error.status}</p>
        <p className="text-gray-600">{error.statusText}</p>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-red-50">
      <h1 className="text-3xl font-bold text-red-600">Unexpected Error</h1>
      <p className="text-gray-600">{(error as Error)?.message}</p>
    </div>
  );
}
