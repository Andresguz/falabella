import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { Api, PokemonListItem } from '../../services/api';

@Component({
  selector: 'app-item-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './item-list.html',
  styleUrls: ['./item-list.scss']
})
export class ItemList implements OnInit {
  private apiService = inject(Api);
  public items$!: Observable<PokemonListItem[]>;

  ngOnInit(): void {
    this.items$ = this.apiService.getItems();
  }
}
