import { Component, inject, OnInit, signal } from '@angular/core';
import { NotificationItem } from './model/notificationinterface';
import { NotificationService } from './services/notification';

@Component({
  selector: 'app-notification',
  imports: [],
  templateUrl: './notification.html',
  styleUrl: './notification.css',
})
export class Notification implements OnInit {
  private readonly notificationService = inject(NotificationService);

  notifications = signal<NotificationItem[]>([]);
  unreadOnly = signal(false);
  page = signal(1);
  limit = signal(10);
  total = signal(0);
  isLoading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.notificationService
      .getNotifications(this.unreadOnly(), this.page(), this.limit())
      .subscribe({
        next: (res) => {
          this.notifications.set(res.data?.notifications || res.data?.results || []);
          this.total.set(typeof res.data?.total === 'number' ? res.data.total : this.notifications().length);
          this.isLoading.set(false);
        },
        error: () => {
          this.errorMessage.set('Unable to load notifications.');
          this.isLoading.set(false);
        },
      });
  }

  setUnreadOnly(unread: boolean): void {
    this.unreadOnly.set(unread);
    this.page.set(1);
    this.loadNotifications();
  }

  nextPage(): void {
    if (this.page() * this.limit() < this.total()) {
      this.page.update((value) => value + 1);
      this.loadNotifications();
    }
  }

  previousPage(): void {
    if (this.page() > 1) {
      this.page.update((value) => value - 1);
      this.loadNotifications();
    }
  }
}
