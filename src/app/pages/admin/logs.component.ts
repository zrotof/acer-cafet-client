import { Component } from '@angular/core';
@Component({
  standalone: true,
  selector: 'app-logs',
  template: `
  <p>Export des logs dispo côté API : GET http://localhost:4000/api/audit/export.xlsx (superadmin).</p>
  <a class="btn" href="http://localhost:4000/api/audit/export.xlsx" target="_blank">📥 Export Excel</a>
  `
})
export class LogsComponent{}
