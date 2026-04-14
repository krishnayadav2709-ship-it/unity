import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Detail5 } from './detail5';

describe('Detail5', () => {
  let component: Detail5;
  let fixture: ComponentFixture<Detail5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Detail5]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Detail5);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
