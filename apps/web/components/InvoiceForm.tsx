'use client';

import { useState } from 'react';
import { LineItemsTable } from './LineItemsTable';
import { saveInvoice, deleteInvoice } from '@/lib/api';

interface InvoiceFormProps {
  data: any;
  setData: (data: any) => void;
  fileId: string;
  fileName: string;
  setMessage: (msg: string) => void;
}

export function InvoiceForm({ data, setData, fileId, fileName, setMessage }: InvoiceFormProps) {
  const [saving, setSaving] = useState(false);

  const handleChange = (field: string, value: any) => {
    setData({ ...data, [field]: value });
  };

  const handleSave = async () => {
    setSaving(true);
    setMessage('Saving...');
    try {
      const invoiceData = {
        ...data,
        fileId,
        fileName
      };
      const savedInvoice = await saveInvoice(invoiceData);
      setData(savedInvoice);
      setMessage('Invoice saved successfully');
    } catch (error) {
      console.error('Save error:', error);
      setMessage('Failed to save invoice');
    }
    setSaving(false);
  };

  const handleDelete = async () => {
    if (!data._id) return;
    setSaving(true);
    setMessage('Deleting...');
    try {
      await deleteInvoice(data._id);
      setData(null);
      setMessage('Invoice deleted');
    } catch {
      setMessage('Failed to delete invoice');
    }
    setSaving(false);
  };

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Vendor</h2>
      <input
        value={data.vendor?.name || ''}
        placeholder="Vendor Name"
        className="input"
        onChange={(e) => handleChange('vendor', { ...data.vendor, name: e.target.value })}
      />
      <input
        value={data.vendor?.address || ''}
        placeholder="Vendor Address"
        className="input"
        onChange={(e) => handleChange('vendor', { ...data.vendor, address: e.target.value })}
      />
      <input
        value={data.vendor?.taxId || ''}
        placeholder="Tax ID"
        className="input"
        onChange={(e) => handleChange('vendor', { ...data.vendor, taxId: e.target.value })}
      />

      <h2 className="text-lg font-semibold">Invoice</h2>
      <input
        value={data.invoice?.number || ''}
        placeholder="Invoice Number"
        className="input"
        onChange={(e) => handleChange('invoice', { ...data.invoice, number: e.target.value })}
      />
      <input
        type="date"
        value={data.invoice?.date || ''}
        className="input"
        onChange={(e) => handleChange('invoice', { ...data.invoice, date: e.target.value })}
      />

      <LineItemsTable
        lineItems={data.invoice?.lineItems || []}
        setLineItems={(items) => handleChange('invoice', { ...data.invoice, lineItems: items })}
      />

      <div className="flex gap-2">
        <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
          Save
        </button>
        <button className="btn btn-destructive" onClick={handleDelete} disabled={saving}>
          Delete
        </button>
      </div>
    </div>
  );
}
