import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEMO_ACTIVITY_LOG,
  DEMO_CONVERSATIONS,
  DEMO_DOCUMENTS,
  DEMO_NOTIFICATIONS,
  DEMO_USER,
  DEMO_WORKSPACES,
} from '../data/demoData';
import {
  deleteDocumentFile,
  fetchBackendHealth,
  fetchDocuments,
} from '../services/api';

const WorkspaceContext = createContext(null);

export function WorkspaceProvider({ children }) {
  const [workspaces] = useState(DEMO_WORKSPACES);
  const [activeWorkspace, setActiveWorkspace] = useState(DEMO_WORKSPACES[0]);
  const [documents, setDocuments] = useState(DEMO_DOCUMENTS);
  const [conversations, setConversations] = useState(DEMO_CONVERSATIONS);
  const [activeConversationId, setActiveConversationId] = useState(
    DEMO_CONVERSATIONS[0]?.id || null
  );
  const [activities, setActivities] = useState(DEMO_ACTIVITY_LOG);
  const [notifications, setNotifications] = useState(DEMO_NOTIFICATIONS);
  const [globalSearch, setGlobalSearch] = useState('');

  const [backendStatus, setBackendStatus] = useState({
    state: 'checking', // 'checking' | 'online' | 'offline'
    data: null,
    lastChecked: null,
  });

  const refreshBackendHealth = useCallback(async () => {
    setBackendStatus((prev) => ({ ...prev, state: 'checking' }));
    try {
      const data = await fetchBackendHealth();
      setBackendStatus({
        state: data?.status === 'healthy' ? 'online' : 'offline',
        data,
        lastChecked: new Date().toLocaleTimeString(),
      });
    } catch {
      setBackendStatus({
        state: 'offline',
        data: null,
        lastChecked: new Date().toLocaleTimeString(),
      });
    }
  }, []);

  const syncDocuments = useCallback(async () => {
    try {
      const serverDocs = await fetchDocuments();
      setDocuments(serverDocs);
    } catch {
      // Keep local state if backend is temporarily unreachable
    }
  }, []);

  useEffect(() => {
    refreshBackendHealth();
    syncDocuments();
  }, [refreshBackendHealth, syncDocuments]);

  const addDemoDocument = useCallback((doc) => {
    setDocuments((prev) => [doc, ...prev.filter((item) => item.id !== doc.id)]);
    setActivities((prev) => [
      {
        id: `act-${Date.now()}`,
        type: doc.status === 'Failed' ? 'error' : 'upload',
        title: `Uploaded ${doc.fileName}`,
        description: `${doc.pages} pages · ${doc.fileSize} · ${doc.status}`,
        timestamp: 'Just now',
        actor: DEMO_USER.name,
      },
      ...prev,
    ]);
  }, []);

  const deleteDemoDocument = useCallback(async (docId) => {
    setDocuments((prev) => prev.filter((item) => item.id !== docId));
    try {
      await deleteDocumentFile(docId);
    } catch {
      // Ignore if backend document was only in client state
    }
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((item) => ({ ...item, unread: false })));
  }, []);

  return (
    <WorkspaceContext.Provider
      value={{
        workspaces,
        activeWorkspace,
        setActiveWorkspace,
        documents,
        addDemoDocument,
        deleteDemoDocument,
        conversations,
        setConversations,
        activeConversationId,
        setActiveConversationId,
        activities,
        setActivities,
        notifications,
        markAllNotificationsRead,
        globalSearch,
        setGlobalSearch,
        backendStatus,
        refreshBackendHealth,
      }}
    >
      {children}
    </WorkspaceContext.Provider>
  );
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider');
  }
  return context;
}
