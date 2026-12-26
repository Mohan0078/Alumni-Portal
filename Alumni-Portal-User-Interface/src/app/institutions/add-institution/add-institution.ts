import { ChangeDetectorRef, Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { InstitutionService } from '../../services/institution-service';
import { Institution, InstitutionRequest } from '../../models/Institution';
import { finalize } from 'rxjs';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-institution-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './add-institution.html',
  styleUrls: ['./add-institution.scss'],
})
export class AddInstitution {
  @Input() instituteId: string | null = null;
  @Input() institution: Institution | null = null;

  @Output() save = new EventEmitter<Institution>();
  @Output() cancel = new EventEmitter<void>();

  institutionForm!: FormGroup;

  isEditMode = false;
  isViewMode = false;
  submitted = false;

  statuses = ['Active', 'Inactive', 'Suspended'];
  loading = false;
  private cdr = inject(ChangeDetectorRef);

  constructor(
    private fb: FormBuilder,
    private institutionService: InstitutionService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initializeForm();

    // Get ID from navigation state
  this.instituteId = history.state?.instituteId || null;

  // Determine whether the page is in view mode
  this.isViewMode = history.state?.isViewMode || false;

  // disabling the form in view mode
  if (this.isViewMode) {
    this.institutionForm.disable();
  }

  console.log('Institute ID:', this.instituteId);

    if (this.instituteId) {
      this.isEditMode = true;

      this.institutionService
        .getInstitutionById(this.instituteId)
        .pipe(
          finalize(() => {
            this.loading = false;
            this.cdr.detectChanges();
          }),
        )
        .subscribe({
          next: (response) => {
            this.institution = response as Institution;
            this.institutionForm.patchValue(this.institution);
            this.loading = false;
          },
          error: () => {
            // this.errorMessage = 'Unable to load institution. Please try again.';
            this.loading = false;
          },
        });
    }
  }

  initializeForm(): void {
    this.institutionForm = this.fb.group({
      id: [this.institution?.id || ''],
      name: ['', [Validators.required, Validators.maxLength(150)]],
      code: ['', [Validators.required, Validators.maxLength(30)]],
      email: ['', [Validators.email]],
      phone: ['', [Validators.pattern(/^[0-9+\-\s()]{7,20}$/)]],
      website: ['', [Validators.pattern(/^https?:\/\/.+\..+/i)]],
      address: [''],
      city: [''],
      state: [''],
      country: [''],
      logo: [''],
      establishedYear: [null, [Validators.min(1800), Validators.max(new Date().getFullYear())]],
      status: ['Active', Validators.required],
      createdAt: [this.institution?.createdAt || null],
      updatedAt: [this.institution?.updatedAt || null],
    });
  }

  get f() {
    return this.institutionForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.institutionForm.invalid) {
      this.institutionForm.markAllAsTouched();
      return;
    }

    console.log('save button called::');
    const formValue = this.institutionForm.value;

    const institution: Institution = {
      ...formValue,
      id: formValue.id || null,
      updatedAt: new Date().toISOString(),
      createdAt: formValue.createdAt || new Date().toISOString(),
    };

    this.save.emit(institution);

    this.institutionService.saveInstitution(institution).subscribe({
      next: (res) => {
        console.log('Institution added successfully', res);
        this.submitted = false;
      },
      error: (err) => {
        console.error('Error adding Institution', err);
      },
    });
  }

  onCancel(): void {
    this.cancel.emit();
  }

  onReset(): void {
    this.submitted = false;

    if (this.isEditMode && this.institution) {
      this.institutionForm.reset({
        ...this.institution,
      });
    } else {
      this.institutionForm.reset({
        status: 'Active',
      });
    }
  }
}
