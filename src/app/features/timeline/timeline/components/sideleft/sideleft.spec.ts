import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sideleft } from './sideleft';

describe('Sideleft', () => {
  let component: Sideleft;
  let fixture: ComponentFixture<Sideleft>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sideleft],
    }).compileComponents();

    fixture = TestBed.createComponent(Sideleft);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
