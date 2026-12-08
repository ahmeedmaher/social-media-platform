import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Sharecomponent } from './sharecomponent';

describe('Sharecomponent', () => {
  let component: Sharecomponent;
  let fixture: ComponentFixture<Sharecomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Sharecomponent],
    }).compileComponents();

    fixture = TestBed.createComponent(Sharecomponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
