import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FollowSuggestion } from '../../../../profile/profile/model/profileinterface';
import { ProfileService } from '../../../../profile/profile/services/profile';

@Component({
  selector: 'app-side-right',
  imports: [RouterLink],
  templateUrl: './side-right.html',
  styleUrl: './side-right.css',
})
export class SideRight implements OnInit {
  private readonly profileService = inject(ProfileService);

  suggestions = signal<FollowSuggestion[]>([]);
  isLoading = signal(true);
  errorMessage = signal('');

  ngOnInit(): void {
    this.profileService.getSuggestions(10).subscribe({
      next: (res) => {
        this.suggestions.set(res.data?.users || res.data?.suggestions || []);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Unable to load suggestions.');
        this.isLoading.set(false);
      },
    });
  }
}
