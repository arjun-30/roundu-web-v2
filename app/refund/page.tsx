import LegalPage from '@/components/LegalPage';

export const metadata = {
    title: 'Refund Policy · RoundU',
    description: 'Cancellations, refunds and our rework guarantee.',
};

export default function RefundPage() {
    return (
        <LegalPage title="Refund Policy" updated="December 2026">
            <p>
                You pay only after the job is done, so most of the time there is nothing
                to refund. This page explains cancellations, rework and refunds.
            </p>
            <p>
                RoundU is not taking bookings yet. We launch in Coimbatore in 2027, and
                this policy applies from then.
            </p>

            <h2>Customer Cancellation</h2>
            <p>
                Nothing is charged when you book. You can cancel any booking before the
                job starts, at no cost.
            </p>

            <h2>Provider Cancellation</h2>
            <p>
                If a provider cancels an accepted booking, you are charged nothing and we
                offer to find you another provider straight away. The provider pays a
                penalty to RoundU.
            </p>
            <p>
                Providers who cancel 3 or more bookings are automatically suspended
                pending review.
            </p>

            <h2>Extra Work Found On Site</h2>
            <p>
                If the provider finds more work than you booked, they must send you a
                quote in the app before starting it. You can approve or decline. You never
                pay for work you did not approve.
            </p>

            <h2>Rework Guarantee</h2>
            <p>If a job is not done properly:</p>
            <ul>
                <li>Report it within <strong>7 days</strong> from the booking in the app</li>
                <li>Add photos and a short description of the problem</li>
                <li>We review it within 48 hours</li>
                <li>We send the same or another provider to fix it at no extra cost</li>
                <li>If it cannot be fixed, you get a full refund for that job within 5 business days</li>
            </ul>

            <h2>Wallet Cashback</h2>
            <p>
                Cashback credited to your in-app wallet is <strong>non-refundable</strong>{' '}
                as cash. It can only be used for future bookings.
            </p>

            <h2>Subscription Cancellations</h2>
            <p>
                You can pause or cancel any subscription plan at any time from the app.
            </p>
            <ul>
                <li><strong>Pause:</strong> No charge during the paused period; resume anytime</li>
                <li><strong>Cancel:</strong> No further charges; you keep access until the current billing period ends</li>
                <li><strong>No partial refunds</strong> for unused days within an active billing cycle</li>
            </ul>

            <h2>Failed Payments</h2>
            <p>
                If a payment after the job fails, you can retry with a different payment
                method. The job stays marked as unpaid until it goes through.
            </p>

            <h2>How to Request a Refund or Rework</h2>
            <ol style={{ listStyleType: 'decimal', paddingLeft: '1.5rem', marginBottom: '1rem' }}>
                <li>Open the RoundU app</li>
                <li>Go to <strong>My Bookings</strong> and select the booking</li>
                <li>Tap <strong>Report an issue</strong></li>
                <li>Follow the on-screen steps</li>
            </ol>

            <h2>Contact</h2>
            <p>
                For refund disputes or questions, email{' '}
                <a href="mailto:admin@roundu.in">admin@roundu.in</a> with your booking ID.
                We respond within 24 hours.
            </p>
        </LegalPage>
    );
}
