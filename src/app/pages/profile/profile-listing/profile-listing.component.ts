import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import { Config } from 'datatables.net';
import moment from 'moment';
import { SweetAlertOptions } from 'sweetalert2';
import { DataTablesResponse } from '../../user/services/user-service-test';
import { CreateProfileDTO, IProfile, IRole, ProfileService } from '../services/profile-service';
import { NgForm } from '@angular/forms';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-profile-listing',
  templateUrl: './profile-listing.component.html',
  styleUrls: ['./profile-listing.component.scss'],
  standalone: false

})
export class ProfileListingComponent implements OnInit, AfterViewInit, OnDestroy {




  delete(id: number) {
    console.log(`Attempting to delete user with ID: ${id}`);
  
    this.profileService.deleteUser(id).subscribe({
      next: () => {
        console.log(`profile with ID ${id} deleted successfully.`);
        this.reloadEvent.emit(true);
      },
      error: (err) => {
        console.error(`Failed to profile user with ID ${id}. Error:`, err);
      }
    });
   
  }
  

  @ViewChild('noticeSwal') noticeSwal!: SwalComponent;

  datatableConfig: Config = {};
  reloadEvent: EventEmitter<boolean> = new EventEmitter();
  swalOptions: SweetAlertOptions = {};
  isLoading = false;
  isCollapsed1 = false;
  profileModel: IProfile = { id: 0, codeProfil: '',created_at:'',etat:'',nom:'' ,roleCodes:[]};
  rolesList: IRole[] = [];

  aProfile: Observable<IProfile>;

  constructor(
    private cdr: ChangeDetectorRef,
    private profileService: ProfileService
  ) {}
  ngOnDestroy(): void {
    this.reloadEvent.unsubscribe();
  }


  ngOnInit(): void {
    this.initializeTable();
  }

  ngAfterViewInit(): void {}



  initializeTable(): void {
    this.profileService.getAllRolles().subscribe(roles => {
      this.rolesList = roles;
    });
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
            const color = data === 'ACTIF' ? 'success' : 'danger';
            return `<span class="badge badge-light-${color}">${data}</span>`;
          }
        },
        {
          title: 'Functionnalities',
          data: 'roles',
          render: (roles: IRole[]) => {
            return roles.map(role => `<span class="badge bg-secondary me-1">${role.libelle}</span>`).join('');
          }
        }
      ]
    };
  }
  isRoleSelected(role: IRole): boolean {
    return this.profileModel.roleCodes.some(r => r.id === role.id);
  }
  toggleRole(role: IRole, event: any): void {
    if (event.target.checked) {
      this.profileModel.roleCodes.push(role);
    } else {
      this.profileModel.roleCodes = this.profileModel.roleCodes.filter(r => r.id !== role.id);
    }
  }
   edit(id: number) {
      this.aProfile = this.profileService.getProfileById(id);
      this.aProfile.subscribe((profile: IProfile) => {
        this.profileModel = profile;
      });
    }
    onSubmit(event: Event, myForm: NgForm) {
      event.preventDefault();
    
      if (myForm && myForm.invalid) {
        return;
      }
    
      this.isLoading = true;
    
      const successAlert: SweetAlertOptions = {
        icon: 'success',
        title: 'Success!',
        text: this.profileModel.id > 0 ? 'Profile updated successfully!' : 'Profile created successfully!',
      };
    
      const errorAlert: SweetAlertOptions = {
        icon: 'error',
        title: 'Error!',
        text: '',
      };
    
      const completeFn = () => {
        this.isLoading = false;
      };
    
   const updateFn = () => {
  const payload: CreateProfileDTO = {
    ...this.profileModel,
    roleCodes: this.profileModel.roleCodes.map((role: IRole) => role.code)
  };

  this.profileService.updateProfile(this.profileModel.id, payload).subscribe({
    next: () => {
      this.showAlert(successAlert);
      this.reloadEvent.emit(true);
    },
    error: (error) => {
      errorAlert.text = this.extractText(error.error);
      this.showAlert(errorAlert);
      this.isLoading = false;
    },
    complete: completeFn,
  });
};

  

    
 const createFn = () => {
  const payload = {
    ...this.profileModel,
    roleCodes: this.profileModel.roleCodes.map((role: IRole) => role.code)
  };

  this.profileService.createProfile(payload as any).subscribe({
    next: () => {
      this.showAlert(successAlert);
      this.reloadEvent.emit(true);
    },
    error: (error) => {
      errorAlert.text = this.extractText(error.error);
      this.showAlert(errorAlert);
      this.isLoading = false;
    },
    complete: completeFn,
  });
};
      if (this.profileModel.id > 0) {
        updateFn();
      } else {
        createFn();
      }
    }
    create() {
      this.profileModel ={ id: 0, codeProfil: '',created_at:'',etat:'',nom:'' ,roleCodes:[]};;
    }
    
    extractText(obj: any): string {
      var textArray: string[] = [];
  
      for (var key in obj) {
        if (typeof obj[key] === 'string') {
          // If the value is a string, add it to the 'textArray'
          textArray.push(obj[key]);
        } else if (typeof obj[key] === 'object') {
          // If the value is an object, recursively call the function and concatenate the results
          textArray = textArray.concat(this.extractText(obj[key]));
        }
      }
  
      // Use a Set to remove duplicates and convert back to an array
      var uniqueTextArray = Array.from(new Set(textArray));
  
      // Convert the uniqueTextArray to a single string with line breaks
      var text = uniqueTextArray.join('\n');
  
      return text;
    }
    
  showAlert(swalOptions: SweetAlertOptions) {
    let style = swalOptions.icon?.toString() || 'success';
    if (swalOptions.icon === 'error') {
      style = 'danger';
    }
    this.swalOptions = Object.assign({
      buttonsStyling: false,
      confirmButtonText: "Ok, got it!",
      customClass: {
        confirmButton: "btn btn-" + style
      }
    }, swalOptions);
    this.cdr.detectChanges();
    this.noticeSwal.fire();
  }

  }