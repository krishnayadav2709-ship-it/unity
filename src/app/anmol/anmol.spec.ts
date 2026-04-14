import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Anmol } from './anmol';

describe('Anmol', () => {
  let component: Anmol;
  let fixture: ComponentFixture<Anmol>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Anmol]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Anmol);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
