import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpUpdate } from './emp-update';

describe('EmpUpdate', () => {
  let component: EmpUpdate;
  let fixture: ComponentFixture<EmpUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpUpdate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmpUpdate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
