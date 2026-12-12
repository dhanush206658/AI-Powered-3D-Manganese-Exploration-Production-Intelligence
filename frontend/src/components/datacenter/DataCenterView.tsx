import React, { useState, useEffect } from 'react';
import { api } from '../../services/api';
import { Database, Upload, FileText, CheckCircle2, RefreshCw, GitCommit, Info } from 'lucide-react';

export const DataCenterView: React.FC = () => {
  const [datasets, setDatasets] = useState<any[]>([]);
  const [uploadName, setUploadName] = useState('');
  const [uploadSource, setUploadSource] = useState('Geological Survey of India');
  const [fileType, setFileType] = useState('GeoJSON');
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);

  const loadDatasets = async () => {
    try {
      const data = await api.getDatasets();
      setDatasets(data);
    } catch (err) {
      console.error("Failed to load datasets:", err);
    }
  };

  useEffect(() => {
    loadDatasets();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadName) return;

    try {
      const res = await api.uploadDataset(uploadName, uploadSource, fileType);
      setUploadStatus(res.message);
      setUploadName('');
      loadDatasets();
    } catch (err) {
      setUploadStatus('Upload failed. Please retry.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Form */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-cyan-950/80 border border-cyan-500/50 text-cyan-300">
              <Upload className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100">Dataset Ingestion & Management</h3>
              <p className="text-xs text-slate-400">Upload satellite rasters, DEM elevation grids, CSV borewell data, or GeoJSON layers</p>
            </div>
          </div>
        </div>

        <form onSubmit={handleUpload} className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="text-xs text-slate-400 mb-1 block">Dataset Title</label>
            <input
              type="text"
              value={uploadName}
              onChange={(e) => setUploadName(e.target.value)}
              placeholder="e.g. Keonjhar Core Drill Data 2026"
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-600 focus:border-cyan-500 focus:outline-none"
              required
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1 block">Data Source</label>
            <input
              type="text"
              value={uploadSource}
              onChange={(e) => setUploadSource(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-cyan-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs text-slate-400 mb-1 block">Format</label>
            <select
              value={fileType}
              onChange={(e) => setFileType(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:border-cyan-500 focus:outline-none"
            >
              <option value="GeoJSON">GeoJSON Vector Polygon</option>
              <option value="CSV">CSV Tabular Borewell Data</option>
              <option value="GeoTIFF">GeoTIFF Satellite Raster</option>
              <option value="DEM">DEM Elevation Grid</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white font-semibold text-xs rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload & Ingest</span>
            </button>
          </div>
        </form>

        {uploadStatus && (
          <div className="mt-4 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{uploadStatus}</span>
          </div>
        )}
      </div>

      {/* Dataset Lineage & Registry */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl">
        <h3 className="font-bold text-slate-100 mb-4 flex items-center gap-2">
          <Database className="w-4 h-4 text-purple-400" />
          Ingested Datasets & Lineage Registry
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 bg-slate-950/50">
                <th className="p-3">Dataset Name</th>
                <th className="p-3">Source</th>
                <th className="p-3">Version</th>
                <th className="p-3">Collection Date</th>
                <th className="p-3">Status</th>
                <th className="p-3">Data Lineage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 text-slate-200">
              {datasets.map((d) => (
                <tr key={d.id} className="hover:bg-slate-800/40">
                  <td className="p-3 font-semibold text-white">{d.name}</td>
                  <td className="p-3 text-slate-400">{d.source}</td>
                  <td className="p-3 font-mono text-purple-300">{d.version}</td>
                  <td className="p-3">{d.collection_date}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 text-[10px] font-mono border border-emerald-800">
                      {d.status}
                    </span>
                  </td>
                  <td className="p-3 text-[11px] text-slate-400 font-mono">
                    Raw Data &rarr; Spatial Indexing &rarr; Feature Extraction &rarr; FastAPI DB
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
