import { Component, OnInit } from '@angular/core';
import { Paiement, PaiementserviceService } from '../Service/paiementservice.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-paiment',
  templateUrl: './paiment.component.html',
  styleUrls: ['./paiment.component.scss'],
  standalone:false
})
export class PaimentComponent {
   paiement: Paiement = {
    montant: 0,
    passagerNom: '',
    passagerPrenom: '',
    passagerReferenceVol: '',
      mode: 'ESPECES'
  };

  constructor(private paiementService: PaiementserviceService) {}

  payerEtTelechargerPdf() {
    this.paiementService.payerEspecesAvecPdf(this.paiement).subscribe({
      next: (pdfBlob) => {
        const blob = new Blob([pdfBlob], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `recu_${this.paiement.passagerNom}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
      },
      error: (err) => {
        console.error('Erreur lors de la génération du PDF', err);
      }
    });
  }
}


