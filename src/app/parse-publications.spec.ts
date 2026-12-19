import { TestBed } from '@angular/core/testing';
import { ParsePublications } from './parse-publications';

describe('ParsePublications', () => {
  let service: ParsePublications;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ParsePublications);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
