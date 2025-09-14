'use client';

interface LineItemsTableProps {
  lineItems: any[];
  setLineItems: (items: any[]) => void;
}

export function LineItemsTable({ lineItems, setLineItems }: LineItemsTableProps) {
  const handleChange = (index: number, field: string, value: any) => {
    const updated = [...lineItems];
    updated[index][field] = field === 'description' ? value : Number(value);
    updated[index].total = updated[index].unitPrice * updated[index].quantity;
    setLineItems(updated);
  };

  const addRow = () =>
    setLineItems([...lineItems, { description: '', unitPrice: 0, quantity: 0, total: 0 }]);

  const removeRow = (index: number) => setLineItems(lineItems.filter((_, i) => i !== index));

  return (
    <div>
      <h3 className="font-semibold mb-2">Line Items</h3>
      <table className="w-full table-auto border border-gray-300 dark:border-gray-700">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2">Description</th>
            <th className="p-2">Unit Price</th>
            <th className="p-2">Quantity</th>
            <th className="p-2">Total</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {lineItems.map((item, idx) => (
            <tr key={idx}>
              <td className="p-2">
                <input
                  value={item.description}
                  onChange={(e) => handleChange(idx, 'description', e.target.value)}
                  className="input w-full"
                />
              </td>
              <td className="p-2">
                <input
                  type="number"
                  value={item.unitPrice}
                  onChange={(e) => handleChange(idx, 'unitPrice', e.target.value)}
                  className="input w-full"
                />
              </td>
              <td className="p-2">
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => handleChange(idx, 'quantity', e.target.value)}
                  className="input w-full"
                />
              </td>
              <td className="p-2">{item.total.toFixed(2)}</td>
              <td className="p-2">
                <button className="btn btn-sm btn-destructive" onClick={() => removeRow(idx)}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className="btn btn-secondary mt-2" onClick={addRow}>
        Add Line Item
      </button>
    </div>
  );
}
