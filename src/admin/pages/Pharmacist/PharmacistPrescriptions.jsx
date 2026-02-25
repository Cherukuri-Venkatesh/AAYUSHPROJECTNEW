import React, { useEffect, useState } from 'react';

const PharmacistPrescriptions = () => {
  const [prescriptions, setPrescriptions] = useState([]);

  const mockPrescriptions = [
    { _id: '1', patientId: 'P001', status: 'Pending', fileUrl: 'prescription1.pdf' },
    { _id: '2', patientId: 'P002', status: 'Ready', fileUrl: 'prescription2.pdf' },
    { _id: '3', patientId: 'P003', status: 'Delivered', fileUrl: 'prescription3.pdf' },
  ];

  const fetchPrescriptions = async () => {
    await new Promise(resolve => setTimeout(resolve, 100));
    setPrescriptions(mockPrescriptions);
  };

  const updateStatus = async (id, status) => {
    await new Promise(resolve => setTimeout(resolve, 100));
    setPrescriptions(prev => prev.map(p => p._id === id ? { ...p, status } : p));
  };

  useEffect(() => { fetchPrescriptions(); }, []);

  return (
    <div className="p-4">
      <h2 className="font-bold mb-3 text-xl">Prescription Orders</h2>
      {prescriptions.map((p, i) => (
        <div key={i} className="border p-3 rounded mb-2 flex justify-between items-center">
          <div>
            <p><b>Patient:</b> {p.patientId}</p>
            <p><b>Status:</b> {p.status}</p>
            <a href={`/${p.fileUrl}`} target="_blank" rel="noreferrer" className="text-blue-500 underline">View</a>
          </div>
          <select value={p.status} onChange={e => updateStatus(p._id, e.target.value)} className="border p-1 rounded">
            <option>Pending</option>
            <option>Packing</option>
            <option>Ready</option>
            <option>Delivered</option>
          </select>
        </div>
      ))}
    </div>
  );
};

export default PharmacistPrescriptions;
