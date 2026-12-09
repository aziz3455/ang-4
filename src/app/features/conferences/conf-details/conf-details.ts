import { Component, inject, input, numberAttribute, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ConfServices } from '../../../services/conf-services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-conf-details',
  imports: [CommonModule],
  templateUrl: './conf-details.html',
  styleUrl: './conf-details.css',
})
export class ConfDetails {
  idActiveRoute!:number
id = input.required({ transform: numberAttribute });
  confService = inject(ConfServices)
  confD = signal<ReturnType<ConfServices['getById']> | undefined>(undefined);
  //inject servive avec inject()
  activeRoute =inject(ActivatedRoute)
  //injecter le service ActivatedRoute in the constructor
  constructor(private route: ActivatedRoute) {  //activate route un service predifinie 
  console.log(this.route.snapshot.params['idActiveRoute']) //snapshot pour recuperer les parametres de l'url
  console.log(this.idActiveRoute)

}
ngOnInit(){
  this.confD.set(this.confService.getById(this.id()))
}
}
