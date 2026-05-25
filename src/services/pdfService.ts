import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { Project } from '../types';

// Extend jsPDF with autotable
declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
  }
}

export const exportProjectToPDF = (project: Project) => {
  const doc = new jsPDF();

  // Add Thai Font Support (Note: This is a simplified version, real Thai support needs font embedding)
  // For this demo, we'll use standard fonts but in a real app, we'd embed 'Sarabun'
  
  doc.setFontSize(20);
  doc.text(`Report: ${project.type}`, 105, 20, { align: 'center' });
  
  doc.setFontSize(12);
  doc.text(`Project Title: ${project.title}`, 20, 40);
  doc.text(`Fiscal Year: ${project.fiscalYear}`, 20, 50);
  doc.text(`Department: ${project.department}`, 20, 60);
  doc.text(`Status: ${project.status}`, 20, 70);
  
  const tableData = [
    ['Field', 'Details'],
    ['Description', project.description],
    ['KPI', project.kpi],
    ['Target', project.target],
    ['Budget Requested', `${project.budgetRequested.toLocaleString()} THB`],
    ['Budget Approved', `${(project.budgetApproved || 0).toLocaleString()} THB`],
    ['Created At', new Date(project.createdAt).toLocaleDateString()],
    ['Updated At', new Date(project.updatedAt).toLocaleDateString()],
  ];

  doc.autoTable({
    startY: 80,
    head: [tableData[0]],
    body: tableData.slice(1),
    theme: 'grid',
    headStyles: { fillStyle: [16, 185, 129] }, // Emerald-500
  });

  doc.save(`${project.type}_${project.title.replace(/\s+/g, '_')}.pdf`);
};

export const exportProjectListToPDF = (projects: Project[], title: string = 'Project List Report') => {
  const doc = new jsPDF();
  
  doc.setFontSize(18);
  doc.text(title, 105, 20, { align: 'center' });
  
  const body = projects.map(p => [
    p.title,
    p.type,
    p.department,
    p.budgetRequested.toLocaleString(),
    p.status
  ]);

  doc.autoTable({
    startY: 30,
    head: [['Title', 'Type', 'Department', 'Budget', 'Status']],
    body: body,
    theme: 'striped',
    headStyles: { fillColor: [16, 185, 129] },
  });

  doc.save(`Project_Report_${new Date().toISOString().split('T')[0]}.pdf`);
};
