import { Component, inject, signal } from '@angular/core';
import { Conference } from '../../../models/conference';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Card } from '../../../core/card/card';
import { Favorite } from '../../../core/favorite/favorite';
import { ConfServices } from '../../../services/conf-services';

@Component({
  selector: 'app-conference-list',
  imports: [CommonModule, FormsModule, Card, Favorite],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css',
})
export class ConferenceList {
  x=signal(1)
  confService = inject(ConfServices);
  constructor() {
    this.x.set(2)
    console.log(this.x())
  }
  
  searchTerm: string = '';
  title:string ="Liste des conférences"
  //favoritesList: Conference[] = [];
  favoritesList = signal<Conference[]>([]);
  
  addtoFavorites(conference: Conference) {
    if (this.favoritesList().includes(conference)) {
      return alert('Cette conférence est déjà dans vos favoris.');
    }else{
      this.favoritesList().push(conference);

  }
}
 searchConferences(){
    return this.confService.getList().filter(conference => conference.titre.toLowerCase().includes(this.searchTerm.toLowerCase()));
 }

 liker(conf: Conference) {
  this.confService.confList.update(list =>
    list.map(c => c.id === conf.id ? { ...c, nbLikes: c.nbLikes + 1 } : c)
  );
}
}