import axios from 'axios';

const API_BASE_URL = 'http://localhost:4000';

export async function uploadPDF(file: File) {
  const formData = new FormData();
  formData.append('pdf', file);
  const res = await axios.post(`${API_BASE_URL}/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return res.data;
}

export async function extractInvoice(fileId: string, model: 'gemini' | 'groq') {
  const res = await axios.post(`${API_BASE_URL}/extract`, { fileId, model }, {
    headers: { 'Content-Type': 'application/json' },
  });
  return res.data;
}

export interface InvoiceData {
  _id?: string;
  fileId: string;
  fileName: string;
  vendor: {
    name: string;
    address?: string;
    taxId?: string;
  };
  invoice: {
    number: string;
    date: string;
    currency?: string;
    subtotal?: number;
    taxPercent?: number;
    total?: number;
    poNumber?: string;
    poDate?: string;
    lineItems: Array<{
      description: string;
      unitPrice: number;
      quantity: number;
      total: number;
    }>;
  };
  createdAt?: string;
  updatedAt?: string;
}

export async function saveInvoice(data: InvoiceData) {
  const res = await axios.post(`${API_BASE_URL}/invoices`, data, {
    headers: { 'Content-Type': 'application/json' },
  });
  return res.data;
}

export async function deleteInvoice(id: string) {
  return axios.delete(`${API_BASE_URL}/invoices/${id}`);
}
