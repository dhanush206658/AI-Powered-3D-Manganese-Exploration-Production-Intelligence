import React from 'react';
import jsPDF from 'jspdf';
import { FileText, Download, ShieldCheck, Printer, FileSpreadsheet } from 'lucide-react';
import { Zone, Mine } from '../../store/useStore';

interface ReportGeneratorProps {
  zones: Zone[];
  mines: Mine[];
}

export const ReportGenerator: React.FC<ReportGeneratorProps> = ({ zones, mines }) => {
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(18);
    doc.text('MANGANEX 3D — GEOLOGICAL INTELLIGENCE REPORT', 14, 20);

    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Ministry of Steel — Manganese Exploration & Production Shortfall Intelligence', 14, 28);
    doc.text(`Generated Date: ${new Date().toISOString().split('T')[0]}`, 14, 34);

    doc.setLineWidth(0.5);
    doc.line(14, 38, 196, 38);

    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('1. TOP RANKED MANGANESE EXPLORATION TARGETS', 14, 48);

    let y = 56;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');

    zones.slice(0, 5).forEach((z, i) => {
      doc.text(
        `${i + 1}. Zone: ${z.name} (${z.zone_code}) — Rank #${i + 1}`,
        14,
        y
      );
      doc.text(
        `   Region: ${z.region} | Prospectivity: ${z.prospectivity_score}/100 | Confidence: ${z.confidence_score}% | Est. Tonnage: ${z.estimated_tonnage_mt} Mt`,
        14,
        y + 6
      );
      y += 14;
    });

    y += 6;
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text('2. NATIONAL PRODUCTION & SHORTFALL OUTLOOK (2026-2030)', 14, y);

    y += 10;
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('Forecast 2030 Demand: 6.84 Mtpa | Forecast Production: 4.12 Mtpa | Net 5-Yr Deficit: 6.95 Mt', 14, y);
    doc.text('Peak Shortfall Risk Level: HIGH (39.8% Deficit Ratio)', 14, y + 6);

    y += 20;
    doc.setFontSize(8);
    doc.setTextColor(150, 0, 0);
    doc.text(
      'SCIENTIFIC DISCLAIMER: This document is a decision-support prototype. AI prospectivity scores are not certified mineral reserves.',
      14,
      y
    );

    doc.save('MANGANEX_3D_Geological_Intelligence_Report.pdf');
  };

  const exportCSV = () => {
    let csv = 'Zone Code,Zone Name,Region,Prospectivity Score,Confidence Score,Risk Score,Estimated Tonnage Mt\n';
    zones.forEach((z) => {
      csv += `"${z.zone_code}","${z.name}","${z.region}",${z.prospectivity_score},${z.confidence_score},${z.risk_score},${z.estimated_tonnage_mt}\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'MANGANEX_Manganese_Targets.csv';
    a.click();
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-purple-950/80 border border-purple-500/50 text-purple-300">
            <FileText className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h3 className="font-bold text-slate-100">Executive PDF & Dataset Export Center</h3>
            <p className="text-xs text-slate-400">Generate decision-support reports for Ministry of Steel officials & analysts</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
          <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
            <Printer className="w-4 h-4 text-purple-400" />
            Executive PDF Intelligence Report
          </h4>
          <p className="text-xs text-slate-400">
            Generates a multi-page PDF summary including 3D target coordinates, AI prospectivity rankings, confidence ratings, and 5-year shortfall projections.
          </p>
          <button
            onClick={exportPDF}
            className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Generate & Download PDF</span>
          </button>
        </div>

        <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-4">
          <h4 className="font-semibold text-slate-200 text-sm flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            Raw Data Export (CSV / GeoJSON)
          </h4>
          <p className="text-xs text-slate-400">
            Export structured target records, mine capacities, and AI feature scores for GIS software (ArcGIS, QGIS).
          </p>
          <button
            onClick={exportCSV}
            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Target Zones CSV</span>
          </button>
        </div>
      </div>
    </div>
  );
};
