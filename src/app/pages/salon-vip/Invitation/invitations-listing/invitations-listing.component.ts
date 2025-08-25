import { AfterViewInit, Component, OnInit,EventEmitter } from '@angular/core';
import { Config } from 'datatables.net';
import { InvitationDto, InvitationServiceService } from '../Service/invitation-service.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-invitations-listing',
  templateUrl: './invitations-listing.component.html',
  styleUrls: ['./invitations-listing.component.scss'],
  standalone:false
})
export class InvitationsListingComponent implements OnInit, AfterViewInit  {
 

  constructor(
    private invitationService: InvitationServiceService,
    private router: Router
  ) {}
    ngOnInit(): void {
    this.initializeTable();
  }

  ngAfterViewInit(): void {}

  create() {
    this.router.navigate(['/apps/SalonVIP/invitations/create']);
  }

  onDetail(id: number): void {
    this.router.navigate(['/apps/SalonVIP/invitations/update', id]);
  }
    delete(id: number) {
    this.invitationService.deleteINVITATION(id).subscribe({
      next: () => {
        console.log(`Invitation ${id} supprimée`);
        this.reloadEvent.emit(true);
      },
      error: err => console.error('Erreur suppression', err)
    });
  }



  datatableConfig: Config = {};

reloadEvent: EventEmitter<boolean> = new EventEmitter();
  initializeTable(): void {
    this.datatableConfig = {

  ajax: (dataTablesParameters: any, callback: (data: any) => void) => {
    this.invitationService.getAllConventions().subscribe(
      (resp: InvitationDto[]) => {
        const invitations = resp.map((i: InvitationDto) => ({
          id: i.id,
          code: i.code,
          nomInvite: i.nomInvite,
          emailInvite: i.emailInvite,
          categorie: i.categorie,
          dateGeneration: i.dateGeneration,
          dateExpiration: i.dateExpiration,
          utilisee: i.utilisee ? '✅ Oui' : '❌ Non'
        }));

        callback({
          data: invitations,
          recordsTotal: invitations.length,
          recordsFiltered: invitations.length
        });
      },
      error => {
        console.error('Erreur chargement invitations', error);
        callback({ data: [], recordsTotal: 0, recordsFiltered: 0 });
      }
    );
  },
  columns: [
    { title: 'Nom invité', data: 'nomInvite' },
    { title: 'Email', data: 'emailInvite' },
    { title: 'Catégorie', data: 'categorie' },
    { title: 'Date génération', data: 'dateGeneration' },
    { title: 'Date expiration', data: 'dateExpiration' },
    { title: 'Utilisée ?', data: 'utilisee' }
  ]
};
}
}
