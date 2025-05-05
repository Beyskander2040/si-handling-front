import { AfterViewInit, ChangeDetectorRef, Component, EventEmitter, OnDestroy, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SwalComponent } from '@sweetalert2/ngx-sweetalert2';
import { Observable } from 'rxjs';
import { SweetAlertOptions } from 'sweetalert2';
import moment from 'moment';
import { Config } from 'datatables.net';
import { DataTablesResponse, IUserModel, UserServiceTest } from '../services/user-service-test';
import { RoleService } from 'src/app/_fake/services/role.service';
import { ProfileService } from '../../profile/services/profile-service';

@Component({
    selector: 'app-user-listing',
    templateUrl: './user-listing.component.html',
    styleUrls: ['./user-listing.component.scss'],
    standalone: false
})
export class UserListingComponent implements OnInit, AfterViewInit, OnDestroy {

  isCollapsed1 = false;
  isCollapsed2 = true;

  isLoading = false;

  users: DataTablesResponse;

  datatableConfig: Config = {};

  // Reload emitter inside datatable
  reloadEvent: EventEmitter<boolean> = new EventEmitter();

  // Single model
  aUser: Observable<IUserModel>;
  userModel: IUserModel = { id: 0, name: '', email: '', role: '',password:'', repeatPassword:'' };

  @ViewChild('noticeSwal')
  noticeSwal!: SwalComponent;

  swalOptions: SweetAlertOptions = {};

  roles$: Observable<DataTablesResponse>;
  datatableInstance: any;

  constructor(private apiService: UserServiceTest, private roleService: RoleService, private cdr: ChangeDetectorRef,apiservice1:ProfileService) { }

  ngAfterViewInit(): void {
    $('#your-table-id tbody').on('click', 'button[data-action="toggle-block"]', (event) => {
      const id = $(event.currentTarget).data('id');
      this.toggleBlock(id);
    });
  }

  ngOnInit(): void {
    this.datatableConfig = {
      serverSide: true,
      ajax: (dataTablesParameters: any, callback) => {
        this.apiService.getUsers(dataTablesParameters).subscribe(resp => {
          callback(resp);
        });
      },
      columns: [
        {
          title: 'Name', data: 'firstname', render: function (data, type, full) {
            // console.log('[render] data:', data);

            const colorClasses = ['success', 'info', 'warning', 'danger'];
            const randomColorClass = colorClasses[Math.floor(Math.random() * colorClasses.length)];

            const initials = data[0].toUpperCase();
            const symbolLabel = `
              <div class="symbol-label fs-3 bg-light-${randomColorClass} text-${randomColorClass}">
                ${initials}
              </div>
            `;

            const nameAndEmail = `
              <div class="d-flex flex-column" data-action="view" data-id="${full.id}">
                <a href="javascript:;" class="text-gray-800 text-hover-primary mb-1">${data}</a>
                <span>${full.email}</span>
              </div>
            `;

            return `
              <div class="symbol symbol-circle symbol-50px overflow-hidden me-3" data-action="view" data-id="${full.id}">
                <a href="javascript:;">
                  ${symbolLabel}
                </a>
              </div>
              ${nameAndEmail}
            `;
          }
        },
        // {
        //   title: 'Role', data: 'role', render: function (data, type, row) {
        //     const roleName = row.roles[0]?.name;
        //     return roleName || '';
        //   },
        //   orderData: [1],
        //   orderSequence: ['asc', 'desc'],
        //   type: 'string',
        // },
        {
          title: 'Last Login', data: 'updatedAt', render: (data, type, full) => {
            const date = data || full.created_at;
            const dateString = moment(date).fromNow();
            return `<div class="badge badge-light fw-bold">${dateString}</div>`;
          }
        },
        {
          title: 'Joined Date', data: 'createdAt', render: function (data) {
            return moment(data).format('DD MMM YYYY, hh:mm a');;
          }
        },
        {
          title: 'Blocked',
          data: 'blocked',
          render: function (data, type, full) {
            const statusBadge = data
              ? '<span class="badge badge-danger">Yes</span>'
              : '<span class="badge badge-success">No</span>';
        
            const actionLabel = data ? 'Deblock' : 'Block';
            const actionClass = data ? 'btn-success' : 'btn-danger';
        
            return `
              ${statusBadge}
              <button class="btn btn-sm ${actionClass} ms-2" data-action="toggle-block" data-id="${full.id}">
                ${actionLabel}
              </button>
            `;
          }
        }
      ],
      createdRow: function (row, data, dataIndex) {
        $('td:eq(0)', row).addClass('d-flex align-items-center');
      },
    };

    this.roles$ = this.roleService.getRoles();
  }
  delete(id: number) {
    console.log(`Attempting to delete user with ID: ${id}`);
  
    this.apiService.deleteUser(id).subscribe({
      next: () => {
        console.log(`User with ID ${id} deleted successfully.`);
        this.reloadEvent.emit(true);
      },
      error: (err) => {
        console.error(`Failed to delete user with ID ${id}. Error:`, err);
      }
    });
  }
  

  edit(id: number) {
    this.aUser = this.apiService.getUser(id);
    this.aUser.subscribe((user: IUserModel) => {
      this.userModel = user;
    });
  }

  create() {
    this.userModel = { id: 0, name: '', email: '', };
  }

  onSubmit(event: Event, myForm: NgForm) {
    event.preventDefault();

    if (myForm && myForm.invalid) {
      return;
    }
    if (this.userModel.id === 0 && this.userModel.password !== this.userModel.repeatPassword) {
      const errorAlert: SweetAlertOptions = {
        icon: 'error',
        title: 'Error!',
        text: 'Passwords do not match!',
      };
      this.showAlert(errorAlert);
      return;
    }

    this.isLoading = true;

    const successAlert: SweetAlertOptions = {
      icon: 'success',
      title: 'Success!',
      text: this.userModel.id > 0 ? 'User updated successfully!' : 'User created successfully!',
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
      this.apiService.updateUser(this.userModel.id, this.userModel).subscribe({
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
      // this.userModel.password = 'test123';
      this.apiService.createUser(this.userModel).subscribe({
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

    if (this.userModel.id > 0) {
      updateFn();
    } else {
      createFn();
    }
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

  ngOnDestroy(): void {
    this.reloadEvent.unsubscribe();
  }

  block(id: number) {
    console.log(`Attempting to block user with ID: ${id}`);
  
    this.apiService.blockUser(id).subscribe({
      next: () => {
        console.log(`User with ID ${id} blocked successfully.`);
        this.showAlert({
          icon: 'success',
          title: 'Success!',
          text: 'User blocked successfully!'
        });
  
        // Update the DataTable row immediately
        if (this.datatableInstance) {
          const row = this.datatableInstance.rows().data().toArray().find((r: any) => r.id === id);
          if (row) {
            row.blocked = true; // Update the blocked status
            const index = this.datatableInstance.rows().indexes().toArray().find((i: number) => this.datatableInstance.row(i).data().id === id);
            this.datatableInstance.row(index).data(row).invalidate().draw(false);
          }
        }
  
      },
      error: (error) => {
        console.error(`Failed to block user with ID ${id}. Error:`, error);
        this.showAlert({
          icon: 'error',
          title: 'Error!',
          text: this.extractText(error.error) || 'An error occurred while blocking the user.'
        });
      }
    });
  }
  toggleBlock(id: number) {
    this.apiService.toggleBlockUser(id).subscribe({
      next: () => {
        this.showAlert({
          icon: 'success',
          title: 'Success!',
          text: 'User status updated successfully!',
        });
        const index = this.datatableInstance.rows().indexes().toArray().find((i: number) => {
          return this.datatableInstance.row(i).data().id === id;
        });
  
        if (index !== undefined) {
          const data = this.datatableInstance.row(index).data();
          data.blocked = !data.blocked;
          this.datatableInstance.row(index).data(data).invalidate().draw(false);
        }
      },
      error: (error) => {
        this.showAlert({
          icon: 'error',
          title: 'Error!',
          text: this.extractText(error.error),
        });
      }
    });
  }
  
  
}
