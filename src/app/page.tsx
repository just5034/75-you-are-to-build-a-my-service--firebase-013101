'use client';

import { useState, useEffect, useCallback } from 'react';
import type { ServiceRequest, Status } from '@/types';
import { CivicRequestForm } from '@/components/civic-request-form';
import { CivicRequestLog } from '@/components/civic-request-log';

export default function Home() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    try {
      const savedRequests = localStorage.getItem('civic-track-requests');
      if (savedRequests) {
        const parsed = JSON.parse(savedRequests, (key, value) => {
          if (key === 'date' && value) {
            return new Date(value);
          }
          return value;
        });
        setRequests(parsed);
      }
    } catch (error) {
      console.error("Failed to load requests from localStorage", error);
    }
  }, []);

  useEffect(() => {
    if (isClient) {
      try {
        localStorage.setItem('civic-track-requests', JSON.stringify(requests));
      } catch (error) {
        console.error("Failed to save requests to localStorage", error);
      }
    }
  }, [requests, isClient]);

  const addRequest = useCallback((newRequestData: Omit<ServiceRequest, 'id' | 'status'>) => {
    const newRequest: ServiceRequest = {
      ...newRequestData,
      id: crypto.randomUUID(),
      status: 'Submitted',
    };
    setRequests(prev => [newRequest, ...prev]);
  }, []);

  const updateRequestStatus = useCallback((id: string, status: Status) => {
    setRequests(prev =>
      prev.map(req => (req.id === id ? { ...req, status } : req))
    );
  }, []);

  const deleteRequest = useCallback((id: string) => {
    setRequests(prev => prev.filter(req => req.id !== id));
  }, []);

  if (!isClient) {
    return null; // Render nothing on the server to prevent hydration mismatch
  }

  return (
    <main className="container mx-auto p-4 md:p-8 space-y-8">
      <header className="text-center">
        <h1 className="text-4xl font-headline font-bold text-primary">CivicTrack</h1>
        <p className="text-muted-foreground mt-2">Your personal log for city service requests.</p>
      </header>
      <CivicRequestForm onAddRequest={addRequest} />
      <CivicRequestLog
        requests={requests}
        onStatusChange={updateRequestStatus}
        onDelete={deleteRequest}
      />
    </main>
  );
}
