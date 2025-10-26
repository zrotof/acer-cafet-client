import { Injectable, inject } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable({ providedIn: 'root' })
export class ToastService {
  private readonly msg = inject(MessageService);

  success(detail: string, summary = 'Succès', life = 3000) {
    this.msg.add({ severity: 'success', summary, detail, life });
  }

  info(detail: string, summary = 'Information', life = 3000) {
    this.msg.add({ severity: 'info', summary, detail, life });
  }

  warn(detail: string, summary = 'Attention', life = 4000) {
    this.msg.add({ severity: 'warn', summary, detail, life });
  }

  error(detail: string, summary = 'Erreur', life = 5000, sticky = false) {
    this.msg.add({ severity: 'error', summary, detail, life, sticky });
  }

  /** Normalise un message d’erreur HTTP/serveur en toast lisible */
  httpError(err: unknown, summary = 'Erreur serveur') {
    let detail = 'Une erreur est survenue.';
    if (typeof err === 'string') detail = err;
    else if (err && typeof err === 'object') {
      const anyErr = err as any;
      detail =
        anyErr?.error?.message ??
        anyErr?.message ??
        anyErr?.statusText ??
        JSON.stringify(anyErr);
    }
    this.error(detail, summary, 6000);
  }
}
