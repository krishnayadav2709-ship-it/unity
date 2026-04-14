import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Detail4 } from './detail4';

describe('Detail4', () => {
  let component: Detail4;
  let fixture: ComponentFixture<Detail4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Detail4]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Detail4);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
