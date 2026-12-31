import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user-service';
import { UserResponseModel } from '../../models/UserResponseModel';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss',
})
export class UserList {
  private cdr = inject(ChangeDetectorRef);
  private userService = inject(UserService);
  private router = inject(Router);

  users: UserResponseModel[] = [];

  filteredUsers: UserResponseModel[] = [];

  searchText = '';
  selectedStatus = '';

  loading = false;
  errorMessage = '';

  totalInstitutions = 0;
  activeInstitutions = 0;
  inactiveInstitutions = 0;
  suspendedInstitutions = 0;

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.errorMessage = '';

    this.userService
      .getAllUsers()
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cdr.detectChanges();
        }),
      )
      .subscribe({
        next: (response) => {
          this.users = response || [];

          this.applyFilters();

          this.loading = false;
        },
        error: () => {
          this.errorMessage = 'Unable to load users. Please try again.';
          this.loading = false;
        },
      });
  }

  applyFilters(): void {
    const search = this.searchText.trim().toLowerCase();

    this.filteredUsers = this.users.filter((item) => {
      const matchesSearch =
        !search ||
        item.name?.toLowerCase().includes(search) ||
        item.status?.toLowerCase().includes(search);

      const matchesStatus = !this.selectedStatus || item.status === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

  editUser(id: string) {
    this.router.navigate(['/add-institution'], {
      state: { instituteId: id },
    });
  }

  refresh(): void {
    this.router.navigate(['/institutions']);
  }

  clearFilters(): void {
    this.searchText = '';
    this.selectedStatus = '';
    this.applyFilters();
  }

  getStatusClass(status: string): string {
    switch (status) {
      case 'Active':
        return 'status-active';

      case 'Inactive':
        return 'status-inactive';

      default:
        return '';
    }
  }

  getInitial(name: string): string {
    return name?.charAt(0)?.toUpperCase() || 'I';
  }
}

