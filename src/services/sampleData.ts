import { BackendService } from './backendService';
import { Project, Notification, BudgetLog } from '../types';

export const populateSampleData = async () => {
  const projects: Partial<Project>[] = [
    {
      title: 'โครงการพัฒนาระบบสารสนเทศ (ผ.01)',
      type: 'ผ.01',
      status: 'approved',
      projectStatus: 'initial',
      department: 'กองการเจ้าหน้าที่',
      budgetRequested: 500000,
      budgetApproved: 450000,
      fiscalYear: 2571,
      createdBy: 'system',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      description: 'พัฒนาระบบ ERP สำหรับเทศบาล',
      kpi: 'ร้อยละความพึงพอใจของผู้ใช้งาน',
      target: '85%'
    },
    {
      title: 'โครงการก่อสร้างถนนคอนกรีตเสริมเหล็ก (ผ.01)',
      type: 'ผ.01',
      status: 'approved',
      projectStatus: 'initial',
      department: 'กองช่าง',
      budgetRequested: 2500000,
      budgetApproved: 2500000,
      fiscalYear: 2571,
      createdBy: 'system',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      description: 'ปรับปรุงเส้นทางการสัญจรในชุมชนถนนคอนกรีตเสริมเหล็ก',
      kpi: 'ร้อยละถนนที่ได้มาตรฐาน',
      target: '100% ของแผน'
    },
    {
      title: 'โครงการติดตั้งโคมไฟ LED สาธารณะ (ผ.02)',
      type: 'ผ.02',
      status: 'approved',
      projectStatus: 'initial',
      department: 'กองช่าง',
      budgetRequested: 1800000,
      budgetApproved: 1800000,
      fiscalYear: 2571,
      createdBy: 'system',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      description: 'เพิ่มความปลอดภัยในการสัญจรและลดอุบัติเหตุ',
      kpi: 'จำนวนจุดที่ติดตั้งสำเร็จ',
      target: '200 จุด'
    },
    {
      title: 'แผนพัฒนาโครงสร้างพื้นฐาน 2572',
      type: 'ผ.01',
      status: 'approved',
      projectStatus: 'corrected',
      department: 'กองช่าง',
      budgetRequested: 2000000,
      budgetApproved: 1300000,
      fiscalYear: 2572,
      createdBy: 'system',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      description: 'แผนความเชื่อมโยงพัฒนาโครงสร้างพื้นฐานในเขตเทศบาลเมืองศิลา',
      kpi: 'ร้อยละถนนที่ได้มาตรฐานในปีงบประมาณ 2572',
      target: '100%'
    }
  ];

  for (const project of projects) {
    const id = project.title === 'แผนพัฒนาโครงสร้างพื้นฐาน 2572' ? 'spec_infra_2572' : 'sample_' + Math.random().toString(36).substr(2, 9);
    await BackendService.saveProject({ ...project, id } as Project);
  }

  // Specific budget log entry for แผนพัฒนาโครงสร้างพื้นฐาน 2572
  const log: BudgetLog = {
    id: 'log_infra_cut_2572',
    projectId: 'spec_infra_2572',
    previousAmount: 2000000,
    newAmount: 1300000,
    changeType: 'cut',
    reason: 'ปรับลดงบประมาณตามสถานการณ์',
    updatedBy: 'system',
    timestamp: new Date().toISOString()
  };
  await BackendService.saveLog(log);

  // Sample Notifications
  const notifications: Partial<Notification>[] = [
    {
      userId: 'system',
      title: 'ยินดีต้อนรับ',
      message: 'ยินดีต้อนรับเข้าสู่ระบบ Sila Digital Plan',
      type: 'info',
      read: false,
      createdAt: new Date().toISOString()
    },
  ];

  for (const notif of notifications) {
    await BackendService.addNotification(notif as Notification);
  }
  
  alert('ข้อมูลตัวอย่างได้รับการติดตั้งลงในระบบแล้ว!');
};
