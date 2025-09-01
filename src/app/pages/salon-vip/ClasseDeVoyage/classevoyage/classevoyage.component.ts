import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, OnInit } from '@angular/core';

import { ClasseVoyage, ClasseVoyageDto, ClasseVoyageService, CompagnieWithClassesDto } from '../Service/ClasseVoyageService';
import { Router, ActivatedRoute } from '@angular/router';
import { Config } from 'datatables.net';
import { CompagniesServiceTest } from '../../../compagnies/Service/compagnies-service-test';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-classevoyage',
  templateUrl: './classevoyage.component.html',
  styleUrls: ['./classevoyage.component.scss'],
  standalone:false
})

export class ClassevoyageComponent implements   OnInit, AfterViewInit {







 // Appelée quand on clique sur "Détails"
onDetail(id: number): void {
  this.router.navigate(['/apps/SalonVIP/ClasseVoyage', id]);
}


  newClasse: ClasseVoyage = {
    nom: '',
    compagnieId: 0,
    accesAutorise: false,
    dureeMaxMinutes: undefined,
    maxInvites: undefined,
    tarif:undefined,
  };

  constructor(private apiService: ClasseVoyageService, 
    private apiService1: CompagniesServiceTest,
    private cdr: ChangeDetectorRef,
    private router: Router, 
    private route: ActivatedRoute,
){ 
   
}
  ngAfterViewInit(): void {
  }
  ngOnInit(): void {
    this.initializeTable();
  }

  datatableConfig: Config = {};

  // Reload emitter inside datatable
  reloadEvent: EventEmitter<boolean> = new EventEmitter();

 initializeTable(): void {
  this.datatableConfig = {
    serverSide: false,

    ajax: (dataTablesParameters: any, callback: (data: any) => void) => {
      this.apiService.getAllCompagniesWithClasses()
        .subscribe((resp: CompagnieWithClassesDto[]) => {

          // Ici on garde 1 ligne par compagnie
          const compagnies = resp.map((c: CompagnieWithClassesDto) => ({
            id: c.compagnieId,
            nom: c.compagnieNom.trim(),
            codeIata: c.compagnieCodeIata,
            logo: c.compagnieLogo,
            classes: c.classes // On garde la liste complète ici
          }));

          callback({
            data: compagnies,
            recordsTotal: compagnies.length,
            recordsFiltered: compagnies.length
          });
        }, error => {
          console.error('Erreur chargement données', error);
          callback({
            data: [],
            recordsTotal: 0,
            recordsFiltered: 0
          });
        });
    },
    columns: [
      {
        title: 'Compagnie',
        data: null,
        render: (data, type, row) => {
          return `
            <div style="display: flex; align-items: center; gap: 8px;">
              <img class="secure-logo" data-filename="${row.logo}" width="250" height="60" style="object-fit: contain; border-radius: 4px;" alt="${row.nom}" />
              <span>${row.nom}</span>
            </div>
          `;
        }
      },
      { title: 'Code IATA', data: 'codeIata' },
    
    ],

    drawCallback: () => {
      // Charger les logos
      const images = document.querySelectorAll('img.secure-logo');
      images.forEach(img => {
        const filename = img.getAttribute('data-filename');
        if (filename) {
          this.apiService1.getLogo(filename).subscribe(blob => {
            const objectUrl = URL.createObjectURL(blob);
            img.setAttribute('src', objectUrl);
          });
        }
      });
  ;
    }
  };
}



}
