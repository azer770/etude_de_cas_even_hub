import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { EventCard } from './event-card';
import { EVENTS } from './events.data';
import { Favorites } from './favorites';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventList {
  private readonly events = signal(EVENTS);

  protected readonly favorites = inject(Favorites);
  protected readonly category = signal<string | null>(null);
  protected readonly favoritesOnly = signal(false);
  protected readonly categories = computed(() => [...new Set(this.events().map((event) => event.category))]);

  protected readonly visibleEvents = computed(() => {
    const category = this.category();
    const favoritesOnly = this.favoritesOnly();
    const favorites = this.favorites.ids();
    return this.events().filter((event) =>
      (category === null || event.category === category) &&
      (!favoritesOnly || favorites.has(event.id)),
    );
  });

  protected toggleFavorites(): void {
    this.favoritesOnly.update((included) => !included);
  }

  protected resetFilters(): void {
    this.category.set(null);
    this.favoritesOnly.set(false);
  }
}
