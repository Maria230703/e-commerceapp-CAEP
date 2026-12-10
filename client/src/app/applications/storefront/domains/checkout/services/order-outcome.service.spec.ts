import { TestBed } from '@angular/core/testing';
import { OrderOutcomeService } from './order-outcome.service';

describe('OrderOutcomeService', () => {
  let outcome: OrderOutcomeService;

  beforeEach(() => {
    TestBed.resetTestingModule();
    outcome = TestBed.inject(OrderOutcomeService);
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-8CKZBH
  it('holds nothing before an order is placed', () => {
    expect(outcome.outcome()).toBeNull();
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-8CKZBH
  it('hands the placed order to the outcome page', () => {
    outcome.set({ number: 'ES-1001', status: 'Confirmed', method: 'bank-transfer', totalCents: 3890, iban: 'IT00X', reference: 'ES-1001' });

    expect(outcome.outcome()?.number).toBe('ES-1001');
  });

  // §REQ:CHCK-PYMN-DTLS-PYMN-ORDR-SBMS-8CKZBH
  it('is kept in memory only: a reloaded page starts with nothing', () => {
    outcome.set({ number: 'ES-1001', status: 'Confirmed', method: 'card', totalCents: 3890 });

    TestBed.resetTestingModule();

    expect(TestBed.inject(OrderOutcomeService).outcome()).toBeNull();
  });
});
