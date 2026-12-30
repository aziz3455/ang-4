import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-conform',
  imports: [],
  templateUrl: './conform.html',
  styleUrl: './conform.css',
})
export class Conform {
  confForm!: FormGroup = new FormGroup({
    username: new FormControl('en attente', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('en attente', [Validators.required, Validators.email]),
    password: new FormControl('en attente', [Validators.required, Validators.minLength(6)]),

 0 });
}
