import { useEffect, useRef, useState } from 'react';
import { BookOpen, History, MessageSquareText } from 'lucide-react';
import { useWorkspace } from '../context/WorkspaceContext';
import { askDocumentQuestion } from '../services/api';
import ConversationList from '../components/chat/ConversationList';
import ChatThread from '../components/chat/ChatThread';
import SourceReferencesPanel from '../components/chat/SourceReferencesPanel';

export default function ChatPage() {
  const {
    documents,
    conversations,
    setConversations,
    activeConversationId,
    setActiveConversationId,
    setActivities,
  } = useWorkspace();

  const activeConversation =
    conversations.find((c) => c.id === activeConversationId) || conversations[0];

  const [selectedDocumentId, setSelectedDocumentId] = useState(
    activeConversation?.documentId || documents[0]?.id || ''
  );
  const [inputValue, setInputValue] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [mobilePanel, setMobilePanel] = useState('chat'); // 'history' | 'chat' | 'sources'
  const streamIntervalRef = useRef(null);

  useEffect(() => {
    if (activeConversation?.documentId) {
      setSelectedDocumentId(activeConversation.documentId);
    } else if (!selectedDocumentId && documents[0]?.id) {
      setSelectedDocumentId(documents[0].id);
    }
  }, [activeConversation?.id, activeConversation?.documentId, documents, selectedDocumentId]);

  useEffect(() => {
    return () => {
      if (streamIntervalRef.current) {
        window.clearInterval(streamIntervalRef.current);
      }
    };
  }, []);

  const handleNewConversation = () => {
    if (streamIntervalRef.current) {
      window.clearInterval(streamIntervalRef.current);
      setIsStreaming(false);
    }
    const newId = `conv-${Date.now()}`;
    const selectedDoc = documents.find((d) => d.id === selectedDocumentId) || documents[0];
    setConversations((prev) => [
      {
        id: newId,
        title: 'New Conversation',
        documentId: selectedDoc?.id || '',
        documentName: selectedDoc?.fileName || 'No document uploaded yet',
        updatedAt: 'Just now',
        messages: [],
      },
      ...prev,
    ]);
    setActiveConversationId(newId);
    setMobilePanel('chat');
  };

  const handleSendMessage = async (text) => {
    if (isStreaming) return;
    const selectedDoc = documents.find((d) => d.id === selectedDocumentId) || documents[0];
    const targetConvId = activeConversation?.id || `conv-${Date.now()}`;
    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const userMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      timestamp: nowTime,
      content: text,
    };

    const assistantId = `msg-${Date.now() + 1}`;

    if (!activeConversation) {
      setConversations((prev) => [
        {
          id: targetConvId,
          title: text.slice(0, 42),
          documentId: selectedDoc?.id || '',
          documentName: selectedDoc?.fileName || 'No document uploaded yet',
          updatedAt: 'Just now',
          messages: [
            userMessage,
            {
              id: assistantId,
              role: 'assistant',
              timestamp: nowTime,
              content: '',
              sources: [],
            },
          ],
        },
        ...prev,
      ]);
      setActiveConversationId(targetConvId);
    } else {
      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== targetConvId) return conv;
          const isDefaultTitle =
            conv.messages.length === 0 &&
            (conv.title === 'New Conversation' ||
              conv.title === 'New Document Conversation' ||
              conv.title.startsWith('Chat: '));
          return {
            ...conv,
            title: isDefaultTitle ? text.slice(0, 42) : conv.title,
            documentId: selectedDoc?.id || conv.documentId,
            documentName: selectedDoc?.fileName || conv.documentName,
            updatedAt: 'Just now',
            messages: [
              ...conv.messages,
              userMessage,
              {
                id: assistantId,
                role: 'assistant',
                timestamp: nowTime,
                content: '',
                sources: [],
              },
            ],
          };
        })
      );
    }

    setInputValue('');
    setIsStreaming(true);

    let fullAnswer = '';
    let sources = [];

    try {
      const response = await askDocumentQuestion({
        documentId: selectedDoc?.id || null,
        question: text,
      });
      fullAnswer = response.answer;
      sources = response.sources || [];

      setActivities((prev) => [
        {
          id: `act-${Date.now()}`,
          type: 'chat',
          title: `Asked "${text.slice(0, 60)}"`,
          description: `${selectedDoc?.fileName || 'Workspace'} · ${sources.length} cited passages`,
          timestamp: 'Just now',
          actor: 'You',
        },
        ...prev,
      ]);
    } catch {
      fullAnswer =
        'Unable to reach the DocuMind AI backend at http://127.0.0.1:8000. Please make sure the FastAPI server is running and try again.';
    }

    const words = fullAnswer.split(' ');
    let index = 0;

    streamIntervalRef.current = window.setInterval(() => {
      index += 4;
      const partial = words.slice(0, index).join(' ');
      const finished = index >= words.length;

      setConversations((prev) =>
        prev.map((conv) => {
          if (conv.id !== targetConvId) return conv;
          return {
            ...conv,
            messages: conv.messages.map((m) =>
              m.id === assistantId
                ? { ...m, content: partial, sources: finished ? sources : [] }
                : m
            ),
          };
        })
      );

      if (finished) {
        window.clearInterval(streamIntervalRef.current);
        streamIntervalRef.current = null;
        setIsStreaming(false);
      }
    }, 28);
  };

  const latestSources =
    [...(activeConversation?.messages || [])]
      .reverse()
      .find((m) => m.role === 'assistant' && m.sources && m.sources.length > 0)?.sources || [];

  const selectedDocument = documents.find((d) => d.id === selectedDocumentId) || documents[0];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-50">
            AI Document Chat
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-zinc-400">
            Ask questions about your uploaded documents and inspect page-level citations.
          </p>
        </div>

        {/* Mobile / Tablet Panel Switcher */}
        <div className="flex items-center rounded-lg border border-slate-200 bg-white p-1 xl:hidden dark:border-zinc-800 dark:bg-zinc-900">
          <button
            type="button"
            onClick={() => setMobilePanel('history')}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
              mobilePanel === 'history'
                ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                : 'text-slate-600 dark:text-zinc-400'
            }`}
          >
            <History className="h-3.5 w-3.5" />
            History
          </button>
          <button
            type="button"
            onClick={() => setMobilePanel('chat')}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
              mobilePanel === 'chat'
                ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                : 'text-slate-600 dark:text-zinc-400'
            }`}
          >
            <MessageSquareText className="h-3.5 w-3.5" />
            Chat
          </button>
          <button
            type="button"
            onClick={() => setMobilePanel('sources')}
            className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
              mobilePanel === 'sources'
                ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300'
                : 'text-slate-600 dark:text-zinc-400'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Sources ({latestSources.length})
          </button>
        </div>
      </div>

      {/* 3-Pane Chat Workspace */}
      <div className="grid h-[calc(100vh-13.5rem)] min-h-[540px] grid-cols-1 gap-4 xl:grid-cols-12">
        <div
          className={`h-full overflow-hidden xl:col-span-3 xl:block ${
            mobilePanel === 'history' ? 'block' : 'hidden'
          }`}
        >
          <ConversationList
            conversations={conversations}
            activeConversationId={activeConversation?.id}
            onSelectConversation={(id) => {
              setActiveConversationId(id);
              setMobilePanel('chat');
            }}
            onNewConversation={handleNewConversation}
          />
        </div>

        <div
          className={`h-full overflow-hidden xl:col-span-6 xl:block ${
            mobilePanel === 'chat' ? 'block' : 'hidden'
          }`}
        >
          <ChatThread
            conversation={activeConversation}
            documents={documents}
            selectedDocumentId={selectedDocumentId}
            onSelectDocument={setSelectedDocumentId}
            inputValue={inputValue}
            onInputChange={setInputValue}
            onSendMessage={handleSendMessage}
            isStreaming={isStreaming}
          />
        </div>

        <div
          className={`h-full overflow-hidden xl:col-span-3 xl:block ${
            mobilePanel === 'sources' ? 'block' : 'hidden'
          }`}
        >
          <SourceReferencesPanel
            sources={latestSources}
            selectedDocument={selectedDocument}
          />
        </div>
      </div>
    </div>
  );
}
