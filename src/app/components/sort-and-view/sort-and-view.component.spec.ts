import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SortAndViewComponent } from './sort-and-view.component';

describe('SortAndViewComponent', () => {
  let component: SortAndViewComponent;
  let fixture: ComponentFixture<SortAndViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SortAndViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SortAndViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
