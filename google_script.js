/**
 * Google Apps Script to manage Sila Digital Plan data in Google Sheets
 * This script can be used to sync data between Firestore and Google Sheets
 */

const SHEET_NAMES = {
  USERS: 'Users',
  PROJECTS: 'Projects',
  BUDGET_LOGS: 'BudgetLogs',
  NOTIFICATIONS: 'Notifications'
};

function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Sila Digital')
      .addItem('Populate Sample Data', 'populateSampleData')
      .addToUi();
}

function populateSampleData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // Sample Users
  const usersSheet = getOrCreateSheet(ss, SHEET_NAMES.USERS);
  usersSheet.clear();
  usersSheet.appendRow(['UID', 'Email', 'DisplayName', 'Role', 'Department', 'Status', 'CreatedAt']);
  const sampleUsers = [
    ['u1', 'admin@sila.go.th', 'Admin User', 'admin', 'กองการเจ้าหน้าที่', 'approved', new Date().toISOString()],
    ['u2', 'director@sila.go.th', 'Director User', 'director', 'สำนักปลัดเทศบาล', 'approved', new Date().toISOString()],
    ['u3', 'staff1@sila.go.th', 'Staff User 1', 'staff', 'กองคลัง', 'approved', new Date().toISOString()],
    ['u4', 'staff2@sila.go.th', 'Staff User 2', 'staff', 'กองช่าง', 'pending', new Date().toISOString()],
    ['u5', 'strategy@sila.go.th', 'Strategy User', 'strategy', 'กองยุทธศาสตร์และงบประมาณ', 'approved', new Date().toISOString()]
  ];
  usersSheet.getRange(2, 1, sampleUsers.length, sampleUsers[0].length).setValues(sampleUsers);

  // Sample Projects
  const projectsSheet = getOrCreateSheet(ss, SHEET_NAMES.PROJECTS);
  projectsSheet.clear();
  projectsSheet.appendRow(['ID', 'Title', 'Type', 'Status', 'Department', 'BudgetRequested', 'FiscalYear', 'CreatedAt']);
  const sampleProjects = [
    ['p1', 'โครงการพัฒนาระบบสารสนเทศ', 'ผ.01', 'approved', 'กองการเจ้าหน้าที่', 500000, 2571, new Date().toISOString()],
    ['p2', 'โครงการปรับปรุงโครงสร้างพื้นฐานดิจิทัล', 'ผ.02', 'submitted', 'กองช่าง', 1200000, 2571, new Date().toISOString()],
    ['p3', 'แผนดำเนินงานติดตั้ง WiFi สาธารณะ', 'ผด.01', 'draft', 'สำนักปลัดเทศบาล', 300000, 2571, new Date().toISOString()],
    ['p4', 'โครงการจัดซื้อคอมพิวเตอร์สำนักงาน', 'ผ.01', 'approved', 'กองคลัง', 250000, 2571, new Date().toISOString()],
    ['p5', 'แผนบำรุงรักษาระบบเครือข่าย', 'ผด.02', 'submitted', 'กองยุทธศาสตร์และงบประมาณ', 150000, 2571, new Date().toISOString()],
    ['p6', 'โครงการ Smart City ระยะที่ 1', 'ผ.01', 'approved', 'สำนักปลัดเทศบาล', 2000000, 2572, new Date().toISOString()],
    ['p7', 'โครงการระบบจัดการขยะอัจฉริยะ', 'ผ.02', 'draft', 'กองสาธารณสุขและสิ่งแวดล้อม', 800000, 2572, new Date().toISOString()]
  ];
  projectsSheet.getRange(2, 1, sampleProjects.length, sampleProjects[0].length).setValues(sampleProjects);

  SpreadsheetApp.getUi().alert('Sample data populated successfully!');
}

function getOrCreateSheet(ss, name) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
  }
  return sheet;
}
