import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConsultoresLista } from './consultores-lista';

describe('ConsultoresLista', () => {
  let component: ConsultoresLista;
  let fixture: ComponentFixture<ConsultoresLista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsultoresLista]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConsultoresLista);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
