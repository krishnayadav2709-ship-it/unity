import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Detail3 } from './detail3';

describe('Detail3', () => {
  let component: Detail3;
  let fixture: ComponentFixture<Detail3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Detail3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Detail3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
