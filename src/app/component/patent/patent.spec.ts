import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Patent } from './patent';

describe('Patent', () => {
  let component: Patent;
  let fixture: ComponentFixture<Patent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Patent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Patent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
