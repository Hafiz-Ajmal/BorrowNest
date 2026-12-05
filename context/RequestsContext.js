
import {
  createContext,
  useContext,
  useState,
} from 'react';

import requestsData from '@/data/requests';

const RequestsContext = createContext(null);

export function RequestsProvider({ children }) {
  const [requests, setRequests] = useState(requestsData);

  // Add a new borrowing request.
  function addRequest(requestDetails) {
    const newRequest = {
      id: `REQ-${Date.now()}`,
      ...requestDetails,
      status: 'Pending',
    };

    setRequests((previousRequests) => [
      newRequest,
      ...previousRequests,
    ]);

    return newRequest;
  }

  // Approve or reject an existing request.
  function updateRequestStatus(requestId, newStatus) {
    setRequests((previousRequests) =>
      previousRequests.map((request) =>
        request.id === requestId
          ? { ...request, status: newStatus }
          : request
      )
    );
  }

  // Remove a request from the current list.
  function removeRequest(requestId) {
    setRequests((previousRequests) =>
      previousRequests.filter(
        (request) => request.id !== requestId
      )
    );
  }

  return (
    <RequestsContext.Provider
      value={{
        requests,
        addRequest,
        updateRequestStatus,
        removeRequest,
      }}
    >
      {children}
    </RequestsContext.Provider>
  );
}

// Convenient way for screens to access shared state.
export function useRequests() {
  const context = useContext(RequestsContext);

  if (!context) {
    throw new Error(
      'useRequests must be used inside RequestsProvider'
    );
  }

  return context;
}
