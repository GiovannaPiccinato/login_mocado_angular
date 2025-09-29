import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultoresForm } from './consultores-form';

describe('ConsultoresForm', () => {
  let component: ConsultoresForm;
  let fixture: ComponentFixture<ConsultoresForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultoresForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsultoresForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
