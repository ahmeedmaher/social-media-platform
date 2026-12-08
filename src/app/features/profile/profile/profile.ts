import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProfileService } from './services/profile';
import { ProfileUser } from './model/profileinterface';

@Component({
  selector: 'app-profile',
  imports: [RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  private readonly profileService = inject(ProfileService);
  readonly activatedRoute = inject(ActivatedRoute);

  profile = signal<ProfileUser | null>(null);
  isLoading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      const userId = params.get('userId');

      if (userId) {
        this.loadUserProfile(userId);
      } else {
        this.loadMyProfile();
      }
    });
  }

  loadMyProfile(): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.profileService.getMyProfile().subscribe({
      next: (res) => {
        const user = res.data?.user || res.data?.profile;
        this.profile.set(user || null);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Unable to load your profile.');
        this.isLoading.set(false);
      },
    });
  }

  loadUserProfile(userId: string): void {
    this.isLoading.set(true);
    this.errorMessage.set('');

    this.profileService.getUserProfile(userId).subscribe({
      next: (res) => {
        const user = res.data?.user || res.data?.profile;
        this.profile.set(user || null);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Unable to load this profile.');
        this.isLoading.set(false);
      },
    });
  }
}
