import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Detail6 } from './detail6';

describe('Detail6', () => {
  let component: Detail6;
  let fixture: ComponentFixture<Detail6>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Detail6]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Detail6);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
