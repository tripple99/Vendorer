import { Component, inject } from '@angular/core';
import { InputGroup } from "primeng/inputgroup";
import { Message } from "primeng/message";
import { InputGroupAddon } from "primeng/inputgroupaddon";
import { Card } from "primeng/card";
import { Password } from "primeng/password";
import { Button } from "primeng/button";
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { AuthService } from '../../service/auth';
import { Toast } from "primeng/toast";
@Component({
  selector: 'app-registeration',
  imports: [InputGroup, InputGroupAddon, Card, Password, Button, ReactiveFormsModule, Message, Toast],
  templateUrl: './registeration.html',
  styleUrl: './registeration.css',
})
export class Registeration {
  authservice = inject(AuthService);
  messageService = inject(MessageService);
  registerationForm:FormGroup;
  constructor(private fb:FormBuilder){
    this.registerationForm = this.fb.group({
      name:['',Validators.required],
      email:['',[Validators.required,Validators.email]],
      password:['',[Validators.required,Validators.minLength(8),Validators.maxLength(16),Validators.pattern('[a-zA-Z0-9]*')]],
      confirmPassword:['',[Validators.required,Validators.minLength(8),Validators.maxLength(16),Validators.pattern('[a-zA-Z0-9]*')]],
      phoneNumber:['',[Validators.required,Validators.minLength(11),Validators.maxLength(11),Validators.pattern('[0-9]{11}')]]
    })
  }

  onSubmit(){
    if(this.registerationForm.invalid){
      this.registerationForm.markAllAsTouched();
      this.showFormErrors();
      return;
    }
    const formValue = this.registerationForm.value
    const data = {
      name:formValue.name,
      phoneNumber:formValue.phoneNumber,
    }
    this.authservice.registerUser(formValue.email,formValue.confirmPassword,data).subscribe({
      next:(res:any)=>{
        console.log(res);
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Registered successfully' });
        this.registerationForm.reset();
      },
      error:(err:any)=>{
        console.log(err);
        this.messageService.add({ severity: 'error', summary: 'Error', detail: err.message });
      }
    })
    console.log(this.registerationForm.value);
    this.registerationForm.reset();
  }

 showFormErrors() {
    const controls = this.registerationForm.controls;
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
