import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Customincre } from './customincre';

describe('Customincre', () => {
  let component: Customincre;
  let fixture: ComponentFixture<Customincre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Customincre]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Customincre);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
