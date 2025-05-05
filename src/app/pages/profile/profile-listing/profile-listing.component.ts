import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import { Config } from 'datatables.net';
import moment from 'moment';
import { SweetAlertOptions } from 'sweetalert2';
import { DataTablesResponse } from '../../user/services/user-service-test';
import { IProfile, ProfileService } from '../services/profile-service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-profile-listing',
  templateUrl: './profile-listing.component.html',
  styleUrls: ['./profile-listing.component.scss'],
  standalone: false

})
export class ProfileListingComponent implements OnInit, AfterViewInit, OnDestroy {
create() {
throw new Error('Method not implemented.');
}
onSubmit($event: any,_t24: NgForm) {
throw new Error('Method not implemented.');
}
edit($event: number) {
throw new Error('Method not implemented.');
}
delete($event: number) {
throw new Error('Method not implemented.');
}

  @ViewChild('noticeSwal') noticeSwal!: SwalComponent;

  datatableConfig: Config = {};
  reloadEvent: EventEmitter<boolean> = new EventEmitter();
  swalOptions: SweetAlertOptions = {};
  isLoading = false;
  isCollapsed1 = false;
  profileModel: IProfile = { id: 0, codeProfil: '',created_at:'',etat:'',nom:'' ,roles:[]};


  constructor(
    private cdr: ChangeDetectorRef,
    private profileService: ProfileService
  ) {}

  ngOnInit(): void {
    this.initializeTable();
  }

  ngAfterViewInit(): void {}

  ngOnDestroy(): void {}

  initializeTable(): void {
    this.datatableConfig = {
      serverSide: false, // Change to false since we're not using true server-side DataTables
      ajax: (dataTablesParameters: any, callback) => {
        this.profileService.getAllProfiles().subscribe(resp => {
          callback({ data: resp });
        });
      },
      columns: [
        { title: 'Name', data: 'nom' },
        { title: 'Code Profile', data: 'codeProfil' },
        {
          title: 'Status',
          data: 'etat',
          render: (data: any) => {
            const color = data === 'active' ? 'success' : 'danger';
            return `<span class="badge badge-light-${color}">${data}</span>`;
          }
        },
        // {
        //   title: 'Created Date',
        //   data: 'created_at',
        //   render: function (data) {
        //     return data ? moment(data).format('DD MMM YYYY, hh:mm a') : '';
        //   }
        // }
      ]
    };
  }
}