import { CurrencyPipe, DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS } from './events.data';
import { Favorites } from './favorites';

@Component({
  selector: 'app-event-details',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventDetails {
  readonly id = input.required<string>();

  protected readonly favorites = inject(Favorites);
  protected readonly event = computed(() => EVENTS.find((item) => String(item.id) === this.id()));
}
