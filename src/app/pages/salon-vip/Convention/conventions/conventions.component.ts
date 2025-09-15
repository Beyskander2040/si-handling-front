import { AfterViewInit, Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Config } from 'datatables.net';
import { ConventionDto, ConventionService, OrganisationDto } from '../Service/ConventionService';
import { Router } from '@angular/router';

@Component({
  selector: 'app-conventions',
  templateUrl: './conventions.component.html',
  styleUrls: ['./conventions.component.scss'],
  standalone:false
})
export class ConventionsComponent implements   OnInit, AfterViewInit{
onDetail(id: number) {
    this.router.navigate(['/apps/SalonVIP/conventions', id]);
}
create() {
throw new Error('Method not implemented.');
}
  datatableConfig: Config = {};
  reloadEvent: EventEmitter<boolean> = new EventEmitter();


  constructor(
    private conventionService: ConventionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeTable();
  }

  ngAfterViewInit(): void {}

  // Redirection vers le formulaire d'update
  onEdit(id: number): void {

    this.router.navigate(['/apps/SalonVIP/conventions/update', id]);
  }

  // Suppression d'une convention
  delete(id: number): void {

    this.conventionService.deleteConvention(id).subscribe({
      next: () => {
        console.log(`Convention ID=${id} supprimée avec succès.`);
        this.reloadEvent.emit(true);
      },
      error: (err) => console.error(`Erreur suppression ID=${id}:`, err)
    });
  }

// Initialisation du DataTable
initializeTable(): void {
  this.datatableConfig = {
    serverSide: false,
    ajax: (dataTablesParameters: any, callback: (data: any) => void) => {
      this.conventionService.getAllOrganisations().subscribe(
        (resp: OrganisationDto[]) => {
          const organisations = resp.map((org: OrganisationDto) => ({
           id: org.id,
            nom: org.nom,
            email: org.email,
            nombrePassagersAutorises: org.nombrePassagersAutorises,
            code: org.code,
            logo: org.logoUrl.split('/').pop() // <-- on prend uniquement "1757501482263_images (3).jpeg"
          }));

          callback({
            data: organisations,
            recordsTotal: organisations.length,
            recordsFiltered: organisations.length
          });
        },
        error => {
          console.error('Erreur chargement organisations', error);
          callback({ data: [], recordsTotal: 0, recordsFiltered: 0 });
        }
      );
    },
    columns: [
      {
        title: 'Organisation',
        data: null,
        render: (data, type, row) => `
          <div style="display:flex; align-items:center;">
    <img class="secure-logo" data-filename="${row.logo}" 
                 width="300" height="100" style="object-fit: contain;" />
            <span>${row.nom}</span>
          </div>
        `
      },
      { title: 'Email', data: 'email' },
      { title: 'Passagers autorisés', data: 'nombrePassagersAutorises' },
      { title: 'Code', data: 'code' }
    ],
    drawCallback: () => {
      const images = document.querySelectorAll('img.secure-logo');
      images.forEach(img => {
        const filename = img.getAttribute('data-filename');
        if (filename) {
          this.conventionService.getLogo(filename).subscribe(blob => {
            const objectUrl = URL.createObjectURL(blob);
            img.setAttribute('src', objectUrl);
          }, error => {
            console.error(`Erreur chargement logo ${filename}`, error);
          });
        }
      });
    }
  };
}}