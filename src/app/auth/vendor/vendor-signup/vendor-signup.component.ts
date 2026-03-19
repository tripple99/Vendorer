import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { CardModule } from 'primeng/card';
import { AuthService } from '../../../service/auth';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-vendor-signup',
  standalone: true,
  imports: [
    CommonModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    InputGroupModule,
    InputGroupAddonModule,
    ReactiveFormsModule,
    CardModule,
    ToastModule,
    RouterLink
  ],
  providers: [MessageService],
  templateUrl: './vendor-signup.html',
  styleUrl: './vendor-signup.css'
})
export class VendorSignupComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  vendorForm: FormGroup;
  loading: boolean = false; // Tracks if the registration is in progress

  constructor(private fb: FormBuilder, private messageService: MessageService) {
    this.vendorForm = this.fb.group({
      storeName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern('[a-zA-Z0-9]*')
      ]],
      phoneNumber: ['', [
        Validators.required,
        Validators.minLength(11),
        Validators.maxLength(11),
        Validators.pattern('[0-9]{11}')
      ]],
      address: ['', Validators.required],
      nin: ['', [
        Validators.required,
        Validators.minLength(11),
        Validators.maxLength(11),
        Validators.pattern('[0-9]{11}')
      ]]
    });
  }

  onSubmit() {
    // 1. Check if the form is valid before proceeding
    if (this.vendorForm.invalid) {
      this.vendorForm.markAllAsTouched(); // This "wakes up" the CSS errors
      this.showFormErrors();             // This shows your Toast
      return;
    }


    this.loading = true; // Disable button and show spinner
    const formValues = this.vendorForm.value;

    // 2. Prepare the data for Step 2 (Firestore)
    const extraData = {
      storeName: formValues.storeName,
      storeAddress: formValues.address, // Correctly mapped from 'address' field
      phoneNumber: formValues.phoneNumber,
      nin: formValues.nin,
    };

    // 3. Call the 2-step registration process
    this.authService.registerVendor(formValues.email, formValues.password, extraData)
      .subscribe({
        next:()=>{
          this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Vendor account created successfully!'
        });

        this.vendorForm.reset();
        this.loading = false;

        // Optional: Redirect to dashboard after a short delay
        // setTimeout(() => this.router.navigate(['/dashboard']), 1500);
      },
      error:(err)=>{
        this.loading = false;
        this.messageService.add({
          severity: 'error',
          summary: 'Registration Failed',
          detail: err.message // Shows Firebase errors (e.g., email-already-in-use)
        });
      }
    })

  }

  /**
   * Identifies the first invalid field and shows a descriptive Toast
   */
  showFormErrors() {
    const controls = this.vendorForm.controls;
    for (const name in controls) {
      if (controls[name].invalid) {
        let errorDetail = `Please check the ${name} field.`;

        if (controls[name].errors?.['required']) errorDetail = `${name} is required.`;
        if (controls[name].errors?.['email']) errorDetail = 'Please enter a valid email address.';
        if (controls[name].errors?.['minlength']) errorDetail = `${name} must be exactly 11 digits.`;
        if (controls[name].errors?.['pattern']) errorDetail = `${name} format is invalid.`;

        this.messageService.add({
          severity: 'warn',
          summary: 'Validation Warning',
          detail: errorDetail
        });

        break; // Stop at the first error found
      }
    }
  }
}