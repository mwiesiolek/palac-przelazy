import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FunduszeUnijneComponent } from './fundusze-unijne.component';

describe('FunduszeUnijneComponent', () => {
  let component: FunduszeUnijneComponent;
  let fixture: ComponentFixture<FunduszeUnijneComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FunduszeUnijneComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FunduszeUnijneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
