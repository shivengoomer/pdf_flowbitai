'use client';

import { useState } from 'react';
import { PDFViewer } from '@/components/PDFViewer';
import { InvoiceForm } from '@/components/InvoiceForm';
import { uploadPDF, extractInvoice } from '@/lib/api';

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [fileId, setFileId] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');
  const [invoiceData, setInvoiceData] = useState<{
    vendor?: { name: string; address?: string; taxId?: string };
    invoice?: { 
      number: string; 
      date: string; 
      currency?: string; 
      subtotal?: number; 
      taxPercent?: number; 
      total?: number; 
      poNumber?: string; 
      poDate?: string; 
      lineItems: Array<{ description: string; unitPrice: number; quantity: number; total: number }> 
    };
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'upload' | 'result'>('upload');

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessage('');
    if (!e.target.files) return;
    const selected = e.target.files[0];
    if (selected.size > 25 * 1024 * 1024) {
      setMessage('File too large (max 25 MB)');
      return;
    }
    setFile(selected);
    setActiveTab('result');
    try {
      const res = await uploadPDF(selected);
      setFileId(res.fileId);
      setFileName(res.fileName);
      setMessage(`Uploaded: ${res.fileName}`);
    } catch (err) {
      console.error('Upload error:', err);
      setMessage('Failed to upload file');
    }
  };

  const handleExtract = async (model: 'gemini' | 'groq') => {
    if (!fileId) return;
    setLoading(true);
    setMessage('Extracting invoice data...');
    try {
      const res = await extractInvoice(fileId, model);
      setInvoiceData(res);
      setMessage('Extraction complete!');
    } catch (error) {
      setMessage('Error during extraction. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen p-6 transition-colors">
      {/* Header */}
      <header className="max-w-6xl mx-auto mb-8">
        <div className="flex items-center justify-between p-6 rounded-4xl shadow-md border border-gray-200">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center mr-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">PDF Insight Analyzer</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Upload, view & extract data from invoices</p>
            </div>
          </div>

          <div className="flex gap-2">
            <span className="px-3 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 rounded-full">Gemini</span>
            <span className="px-3 py-1 text-xs font-medium bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full">Groq</span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-6xl mx-auto bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-200  overflow-hidden">
        {/* Tabs */}
        <div className="flex">
          <button
            className={`flex-1 py-3 text-sm font-semibold ${
              activeTab === 'upload'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'
            }`}
            onClick={() => setActiveTab('upload')}
          >
            Upload PDF
          </button>
          <button
            className={`flex-1 py-3 text-sm font-semibold ${
              activeTab === 'result'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300'
            }`}
            onClick={() => setActiveTab('result')}
          >
            Analysis Result
          </button>
        </div>

        <div className="flex flex-col md:flex-row">
          {/* Left */}
          <section className="w-full md:w-1/2 p-6 border-b md:border-b-0 md:border-r border-gray-200 ">
            {activeTab === 'upload' ? (
              <div className="flex flex-col items-center justify-center h-full py-12 text-center">
                <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Upload PDF Invoice</h2>
                <p className="text-gray-500 dark:text-gray-400 mb-6">Max size: 25MB</p>
                <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow-md">
                  Choose File
                  <input type="file" accept="application/pdf" onChange={handleUpload} className="hidden" />
                </label>
              </div>
            ) : (
              <div>
                {file && <PDFViewer file={file} />}
                {message && (
                  <div
                    className={`mt-4 p-3 rounded-lg text-sm ${
                      message.includes('Uploaded')
                        ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                        : message.includes('Error')
                        ? 'bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300'
                        : 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                    }`}
                  >
                    {message}
                  </div>
                )}

                <div className="mt-6 flex gap-3">
                  <button
                    onClick={() => handleExtract('gemini')}
                    disabled={loading || !fileId}
                    className="flex-1 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:opacity-50"
                  >
                    {loading ? 'Extracting...' : 'Extract with Gemini'}
                  </button>
                  <button
                    onClick={() => handleExtract('groq')}
                    disabled={loading || !fileId}
                    className="flex-1 py-2 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 disabled:opacity-50"
                  >
                    {loading ? 'Extracting...' : 'Extract with Groq'}
                  </button>
                </div>
              </div>
            )}
          </section>

          {/* Right */}
          <section className="w-full md:w-1/2 p-6 bg-gray-50 dark:bg-gray-950">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Invoice Details</h2>
            {invoiceData ? (
              <InvoiceForm data={invoiceData} setData={setInvoiceData} fileId={fileId} fileName={fileName} setMessage={setMessage} />
            ) : (
              <div className="flex flex-col items-center justify-center h-72 border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg">
                <p className="text-gray-500 dark:text-gray-400">No data yet</p>
                <p className="text-xs text-gray-400 dark:text-gray-500">Upload & extract to view invoice</p>
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto mt-6 text-center text-xs text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} PDF Insight Analyzer
      </footer>
    </div>
  );
}
