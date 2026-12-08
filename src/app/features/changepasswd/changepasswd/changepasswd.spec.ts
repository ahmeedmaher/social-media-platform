import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Changepasswd } from './changepasswd';

describe('Changepasswd', () => {
  let component: Changepasswd;
  let fixture: ComponentFixture<Changepasswd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Changepasswd],
    }).compileComponents();

    fixture = TestBed.createComponent(Changepasswd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
