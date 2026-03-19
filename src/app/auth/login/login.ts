import { Component } from '@angular/core';
import { Card } from "primeng/card";
import { InputGroup } from "primeng/inputgroup";
import { InputGroupAddon } from "primeng/inputgroupaddon";
import { Button } from "primeng/button";
import { Password } from "primeng/password";
import {FormGroup,FormControl,Validators,ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [Card, InputGroup, InputGroupAddon, Button, Password,ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginForm:FormGroup;

  constructor(){
    this.loginForm = new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required,Validators.minLength(8),Validators.maxLength(16),Validators.pattern('^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$')]),
    });
  }

  onSubmit(){
    console.log(this.loginForm.value);
  }
}
