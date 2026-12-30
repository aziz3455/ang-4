import { Component, inject, input, numberAttribute, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ConfServices } from '../../../services/conf-services';

@Component({
  selector: 'app-conf-details',
  imports: [CommonModule],
  templateUrl: './conf-details.html',
  styleUrl: './conf-details.css',
})
export class ConfDetails implements OnInit {
  private confService = inject(ConfServices);
  private route = inject(ActivatedRoute);

  id = input<number | undefined>(undefined, { transform: numberAttribute });

  idActiveRoute!: number;
  confD = signal<any | undefined>(undefined);

  ngOnInit(): void {
    this.idActiveRoute = Number(this.route.snapshot.params['idActiveRoute']);
    console.log('route param id:', this.idActiveRoute);

    const idToUse = this.id() ?? this.idActiveRoute;

    if (!idToUse || Number.isNaN(idToUse)) {
      console.error('Invalid conference id:', idToUse);
      return;
    }

    this.confService.getById(idToUse).subscribe({
      next: (data: any) => this.confD.set(data),
      error: (err: any) =>
        console.error('Erreur lors de la récupération des détails de la conférence :', err),
    });
  }
}