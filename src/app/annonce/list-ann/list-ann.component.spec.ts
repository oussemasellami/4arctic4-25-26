import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAnnComponent } from './list-ann.component';

describe('ListAnnComponent', () => {
  let component: ListAnnComponent;
  let fixture: ComponentFixture<ListAnnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ListAnnComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListAnnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
