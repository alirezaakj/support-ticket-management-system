import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketCreatePage } from './ticket-create-page';

describe('TicketCreatePage', () => {
  let component: TicketCreatePage;
  let fixture: ComponentFixture<TicketCreatePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketCreatePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketCreatePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
