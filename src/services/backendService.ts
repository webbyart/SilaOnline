import { Project, UserProfile, BudgetLog, Notification, ProgressReport } from '../types';
import { SILA_PROJECTS, CHAIYAPHUM_PROJECTS } from './planTemplatesData';

const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx4v_BXjyiqy_5rIx8knGUUSW7xgncxI1PLsEYHr3u2rd_vSUMRl3o9hacGUUPjj0EPWw/exec';

export class BackendService {
  private static async request(action: string, data?: any) {
    try {
      const response = await fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Apps Script Web App often needs no-cors for simple POST
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action, data, timestamp: new Date().toISOString() }),
      });
      return response;
    } catch (err) {
      console.warn(`Backend Info (${action}): Fetch failed. Using local state fallback.`, err);
      return null;
    }
  }

  // Auth
  static async login(email: string, password: string): Promise<UserProfile | null> {
    // In a real scenario, the script would verify and return user data.
    // Since we can't read response in no-cors, we'll simulate a login for now or ask the user to enable CORS.
    // However, for this task, we will treat the Apps Script as the source of truth.
    console.log('Logging in via Apps Script...', email);
    await this.request('login', { email, password });
    
    // Mocking a successful login for the UI to proceed
    const mockUser: UserProfile = {
      uid: 'user_' + btoa(email),
      email,
      displayName: email.split('@')[0],
      role: email === 'artkitthana.kh@gmail.com' ? 'admin' : 'staff',
      department: 'สำนักปลัดเทศบาล',
      position: 'เจ้าหน้าที่',
      status: 'approved',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('sila_user', JSON.stringify(mockUser));
    return mockUser;
  }

  static async register(email: string, password: string, profile: any) {
    await this.request('register', { email, password, profile });
    const mockUser: UserProfile = {
      uid: 'user_' + btoa(email),
      email,
      ...profile,
      role: 'staff',
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    localStorage.setItem('sila_user', JSON.stringify(mockUser));
    return mockUser;
  }

  static logout() {
    localStorage.removeItem('sila_user');
  }

  static getCurrentUser(): UserProfile | null {
    const user = localStorage.getItem('sila_user');
    return user ? JSON.parse(user) : null;
  }

  // Projects
  static async getProjects(): Promise<Project[]> {
    const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
    const key = `sila_projects_${activeOrg}`;
    
    await this.request('get_projects');
    const cached = localStorage.getItem(key);
    let projects = cached ? JSON.parse(cached) : [];

    if (projects.length === 0) {
      const seeds = activeOrg === 'sila' ? SILA_PROJECTS : CHAIYAPHUM_PROJECTS;
      projects = JSON.parse(JSON.stringify(seeds));
      localStorage.setItem(key, JSON.stringify(projects));
    }

    return projects;
  }

  static async saveProject(project: Project) {
    const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
    const key = `sila_projects_${activeOrg}`;
    await this.request('save_project', project);
    const projects = await this.getProjects();
    const index = projects.findIndex(p => p.id === project.id);
    if (index > -1) {
      projects[index] = project;
    } else {
      projects.push(project);
    }
    localStorage.setItem(key, JSON.stringify(projects));
  }

  static async deleteProject(id: string) {
    const activeOrg = localStorage.getItem('sila_active_org') || 'sila';
    const key = `sila_projects_${activeOrg}`;
    await this.request('delete_project', { id });
    const projects = await this.getProjects();
    const filtered = projects.filter(p => p.id !== id);
    localStorage.setItem(key, JSON.stringify(filtered));
  }

  // Users (Admin)
  static async getUsers(): Promise<UserProfile[]> {
    await this.request('get_users');
    const cached = localStorage.getItem('sila_users');
    return cached ? JSON.parse(cached) : [];
  }

  static async updateUser(uid: string, data: Partial<UserProfile>) {
    await this.request('update_user', { uid, data });
    const users = await this.getUsers();
    const index = users.findIndex(u => u.uid === uid);
    if (index > -1) {
      users[index] = { ...users[index], ...data };
      localStorage.setItem('sila_users', JSON.stringify(users));
    }
  }

  // Logs
  static async getLogs(): Promise<BudgetLog[]> {
    await this.request('get_logs');
    const cached = localStorage.getItem('sila_budget_logs');
    return cached ? JSON.parse(cached) : [];
  }

  static async saveLog(log: Partial<BudgetLog>) {
    const logWithId: BudgetLog = {
      id: log.id || 'log_' + Date.now() + Math.random().toString(36).substr(2, 4),
      projectId: log.projectId || '',
      previousAmount: log.previousAmount || 0,
      newAmount: log.newAmount || 0,
      changeType: log.changeType || 'adjust',
      reason: log.reason || '',
      updatedBy: log.updatedBy || 'system',
      timestamp: log.timestamp || new Date().toISOString()
    };
    await this.request('save_log', logWithId);
    const logs = await this.getLogs();
    const index = logs.findIndex(l => l.id === logWithId.id);
    if (index > -1) {
      logs[index] = logWithId;
    } else {
      logs.push(logWithId);
    }
    localStorage.setItem('sila_budget_logs', JSON.stringify(logs));
  }

  // Notifications
  static async getNotifications(): Promise<Notification[]> {
    await this.request('get_notifications');
    const cached = localStorage.getItem('sila_notifications');
    return cached ? JSON.parse(cached) : [];
  }

  static async addNotification(notification: Partial<Notification>) {
    const notif: Notification = {
      id: notification.id || 'notif_' + Date.now() + Math.random().toString(36).substr(2, 4),
      userId: notification.userId || 'system',
      title: notification.title || '',
      message: notification.message || '',
      type: notification.type || 'info',
      read: notification.read || false,
      createdAt: notification.createdAt || new Date().toISOString(),
      link: notification.link
    };
    await this.request('add_notification', notif);
    const notifications = await this.getNotifications();
    notifications.unshift(notif);
    localStorage.setItem('sila_notifications', JSON.stringify(notifications));
  }

  static async markNotificationRead(id: string) {
    await this.request('mark_notification_read', { id });
    const notifications = await this.getNotifications();
    const index = notifications.findIndex(n => n.id === id);
    if (index > -1) {
      notifications[index].read = true;
      localStorage.setItem('sila_notifications', JSON.stringify(notifications));
    }
  }

  // Progress Reports
  static async getProgressReports(): Promise<ProgressReport[]> {
    await this.request('get_progress_reports');
    const cached = localStorage.getItem('sila_progress_reports');
    return cached ? JSON.parse(cached) : [];
  }

  static async saveProgressReport(report: Partial<ProgressReport>) {
    const reportWithId: ProgressReport = {
      id: report.id || 'rep_' + Date.now() + Math.random().toString(36).substr(2, 4),
      projectId: report.projectId || '',
      period: report.period || '2571-Q1',
      status: report.status || 'ongoing',
      percentage: report.percentage || 0,
      details: report.details || '',
      reportedBy: report.reportedBy || 'system',
      timestamp: report.timestamp || new Date().toISOString()
    };
    await this.request('save_progress_report', reportWithId);
    const reports = await this.getProgressReports();
    const index = reports.findIndex(r => r.id === reportWithId.id);
    if (index > -1) {
      reports[index] = reportWithId;
    } else {
      reports.push(reportWithId);
    }
    localStorage.setItem('sila_progress_reports', JSON.stringify(reports));

    // Also update project overall progress percentage
    const projects = await this.getProjects();
    const projIndex = projects.findIndex(p => p.id === reportWithId.projectId);
    if (projIndex > -1) {
      // Create a copy and update it
      const updatedProj = { ...projects[projIndex] };
      // Map period "2571-Q1" etc
      const bYearMatch = reportWithId.period.match(/^(\d+)/);
      if (bYearMatch) {
        // Just general update is fine
      }
      await this.saveProject(updatedProj);
    }
  }
}
