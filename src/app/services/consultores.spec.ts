import { TestBed } from '@angular/core/testing';

import { Consultores } from './consultores';

describe('Consultores', () => {
  let service: Consultores;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Consultores);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
