import { UploadResponse, ExtractRequest, InvoiceDocument } from '../types';

const API_BASE = '/api';

export async function uploadPDF(file: File): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch(`${API_BASE}/upload`, {
    method: 'POST',
    body: formData,
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.statusText}`);
  }

  return response.json();
}

export async function extractInvoice(fileId: string, model: 'gemini' | 'groq'): Promise<Partial<InvoiceDocument>> {
  const body: ExtractRequest = { fileId, model };

  const response = await fetch(`${API_BASE}/extract`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    throw new Error(`Extraction failed: ${response.statusText}`);
  }

  return response.json();
}

export async function getInvoices(searchQuery?: string): Promise<InvoiceDocument[]> {
  const url = searchQuery ? `${API_BASE}/invoices?q=${encodeURIComponent(searchQuery)}` : `${API_BASE}/invoices`;
  
  const response = await fetch(url);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch invoices: ${response.statusText}`);
  }

  return response.json();
}

export async function getInvoice(id: string): Promise<InvoiceDocument> {
  const response = await fetch(`${API_BASE}/invoices/${id}`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch invoice: ${response.statusText}`);
  }

  return response.json();
}

export async function createInvoice(invoice: Omit<InvoiceDocument, '_id' | 'createdAt' | 'updatedAt'>): Promise<InvoiceDocument> {
  const response = await fetch(`${API_BASE}/invoices`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(invoice),
  });

  if (!response.ok) {
    throw new Error(`Failed to create invoice: ${response.statusText}`);
  }

  return response.json();
}

export async function updateInvoice(id: string, updates: Partial<InvoiceDocument>): Promise<InvoiceDocument> {
  const response = await fetch(`${API_BASE}/invoices/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates),
  });

  if (!response.ok) {
    throw new Error(`Failed to update invoice: ${response.statusText}`);
  }

  return response.json();
}

export async function deleteInvoice(id: string): Promise<void> {
  const response = await fetch(`${API_BASE}/invoices/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`Failed to delete invoice: ${response.statusText}`);
  }
}