import { TestBed } from '@angular/core/testing';

import { PostsPosts } from './posts';

describe('PostsPosts', () => {
  let service: PostsPosts;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PostsPosts);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
