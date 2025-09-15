import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';
export interface Paiement {
  id?: number;
  montant: number;
  datePaiement?: string; // ISO string
  recuReference?: string;
  mode?: string;
  passagerNom: string;
  passagerPrenom: string;
  passagerReferenceVol: string;
}
export interface Passager {
  id?: number;
  nom: string;
  prenom: string;
  referenceVol: string;
  compagnieId: number;
}
@Injectable({
  providedIn: 'root'
})
export class PaiementserviceService {
  private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;
  private baseUrl = `${environment.apiUrl}/paiment`; 

  constructor(private http: HttpClient) {}
 private getAuthHeaders(): HttpHeaders {
    const lsValue = localStorage.getItem(this.authLocalStorageToken);
    const authData = lsValue ? JSON.parse(lsValue) : null;

    if (!authData?.authToken) {
      throw new Error('Authentication token is missing');
    }

    return new HttpHeaders({
      Authorization: `Bearer ${authData.authToken}`
    });
  }
  payerEspecesAvecPdf(paiement: Paiement): Observable<Blob> {
    return this.http.post(
      `${this.baseUrl}/especes/pdf`,
      paiement,
      { 
        headers: this.getAuthHeaders(),
        responseType: 'blob' // important pour recevoir le PDF
      }
    ).pipe(
      tap(() => console.log('[PaiementService] PDF reçu')),
      catchError(err => {
        console.error('[PaiementService] Erreur PDF:', err);
        return throwError(() => err);
      })
    );
  }

    // Créer un paiement pour un passager
  createPayment(
    paiement: Paiement,
    returnUrl: string,
    cancelUrl: string,
    webhookUrl: string
  ): Observable<{ paymentUrl: string }> {
    return this.http.post<{ paymentUrl: string }>(
      `${this.baseUrl}/paymee?returnUrl=${encodeURIComponent(returnUrl)}&cancelUrl=${encodeURIComponent(cancelUrl)}&webhookUrl=${encodeURIComponent(webhookUrl)}`,
      paiement,
      { headers: this.getAuthHeaders() }
    ).pipe(
      tap(res => console.log('[PaiementService] Payment created:', res)),
      catchError(err => {
        console.error('[PaiementService] Error creating payment:', err);
        return throwError(() => err);
      })
    );
  }
  // Récupérer tous les paiements d’un passager
  getPaiements(passagerId: number): Observable<Paiement[]> {
    return this.http.get<Paiement[]>(`${this.baseUrl}/${passagerId}/paiements`, {
      headers: this.getAuthHeaders()
    }).pipe(
      tap(res => console.log('[PaiementService] Paiements retrieved:', res)),
      catchError(err => {
        console.error('[PaiementService] Error fetching paiements:', err);
        return throwError(() => err);
      })
    );
  }


}
