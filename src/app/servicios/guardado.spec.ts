import { TestBed } from '@angular/core/testing';

import { Guardado } from './guardado';

describe('Guardado', () => {
  let service: Guardado;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Guardado);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
