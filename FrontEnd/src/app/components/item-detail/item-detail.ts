import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Observable, switchMap } from 'rxjs';
import { Api, PokemonDetail } from '../../services/api';

@Component({
  selector: 'app-item-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './item-detail.html',
  styleUrls: ['./item-detail.scss']
})
export class ItemDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private apiService = inject(Api);

  public item$!: Observable<PokemonDetail>;

  ngOnInit(): void {
    this.item$ = this.route.paramMap.pipe(
      switchMap(params => {
        const id = Number(params.get('id'));
        return this.apiService.getItem(id);
      })
    );
  }
}
