import { Project, UserProfile } from '../types';

/**
 * Service to sync data with Google Sheets
 */
export class GoogleSheetsService {
  private static accessToken: string | null = localStorage.getItem('google_access_token');
  private static spreadsheetId: string | null = localStorage.getItem('google_spreadsheet_id');
  private static scriptUrl: string | null = localStorage.getItem('google_script_url');

  static setAccessToken(token: string) {
    this.accessToken = token;
  }

  static setSpreadsheetId(id: string) {
    this.spreadsheetId = id;
    localStorage.setItem('google_spreadsheet_id', id);
  }

  static getSpreadsheetId() {
    return this.spreadsheetId;
  }

  static setScriptUrl(url: string) {
    this.scriptUrl = url;
    localStorage.setItem('google_script_url', url);
  }

  static getScriptUrl() {
    return this.scriptUrl;
  }

  /**
   * Send data to Google Apps Script Web App
   */
  static async syncToScript(action: string, data: any) {
    if (!this.scriptUrl) return;

    try {
      const response = await fetch(this.scriptUrl, {
        method: 'POST',
        mode: 'no-cors', // Apps Script often requires no-cors for simple triggers
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action, data, timestamp: new Date().toISOString() }),
      });
      return response;
    } catch (err) {
      console.error('Failed to sync to Apps Script:', err);
    }
  }

  private static async request(endpoint: string, method: string = 'GET', body?: any) {
    if (!this.accessToken) throw new Error('Google Access Token not found. Please sign in again.');
    if (!this.spreadsheetId) throw new Error('Spreadsheet ID not set. Please set it in Admin Panel.');

    const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${this.spreadsheetId}${endpoint}`, {
      method,
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: body ? JSON.stringify(body) : undefined,
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Google Sheets API Error: ${error.error?.message || response.statusText}`);
    }

    return response.json();
  }

  /**
   * Sync a project to the Google Sheet
   */
  static async syncProject(project: Project) {
    const sheetName = 'Projects';
    
    // 1. Check if sheet exists, if not create it
    try {
      await this.ensureSheetExists(sheetName, ['ID', 'Title', 'Type', 'Status', 'Department', 'BudgetRequested', 'BudgetApproved', 'FiscalYear', 'Updated At']);
    } catch (e) {
      console.error('Error ensuring sheet exists:', e);
    }

    // 2. Find if row exists
    const rows = await this.getSheetData(sheetName);
    const rowIndex = rows.findIndex((row: any[]) => row[0] === project.id);

    const rowData = [
      project.id,
      project.title,
      project.type,
      project.status,
      project.department,
      project.budgetRequested,
      project.budgetApproved || 0,
      project.fiscalYear,
      new Date().toISOString()
    ];

    if (rowIndex === -1) {
      // Append new row
      await this.appendRow(sheetName, rowData);
    } else {
      // Update existing row (rowIndex + 1 because Sheets is 1-indexed and header is row 1)
      await this.updateRow(sheetName, rowIndex + 1, rowData);
    }

    // Also sync to Apps Script if configured
    await this.syncToScript('sync_project', project);
  }

  /**
   * Sync multiple projects
   */
  static async syncAllProjects(projects: Project[]) {
    for (const project of projects) {
      await this.syncProject(project);
    }
    await this.syncToScript('sync_all_projects', projects);
  }

  private static async ensureSheetExists(title: string, headers: string[]) {
    const spreadsheet = await this.request('');
    const sheet = spreadsheet.sheets.find((s: any) => s.properties.title === title);

    if (!sheet) {
      await this.request(':batchUpdate', 'POST', {
        requests: [{
          addSheet: {
            properties: { title }
          }
        }]
      });
      // Add headers
      await this.updateRow(title, 0, headers);
    }
  }

  private static async getSheetData(title: string) {
    const data = await this.request(`/values/${title}!A:Z`);
    return data.values || [];
  }

  private static async appendRow(title: string, values: any[]) {
    return this.request(`/values/${title}!A1:append?valueInputOption=RAW`, 'POST', {
      values: [values]
    });
  }

  private static async updateRow(title: string, index: number, values: any[]) {
    const range = `${title}!A${index + 1}`;
    return this.request(`/values/${range}?valueInputOption=RAW`, 'PUT', {
      values: [values]
    });
  }

  /**
   * Create a new spreadsheet and return its ID
   */
  static async createNewSpreadsheet(title: string = 'Sila Digital Plan Data') {
    const response = await fetch('https://sheets.googleapis.com/v4/spreadsheets', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        properties: { title }
      }),
    });

    if (!response.ok) throw new Error('Failed to create spreadsheet');
    const data = await response.json();
    this.setSpreadsheetId(data.spreadsheetId);
    return data.spreadsheetId;
  }
}
