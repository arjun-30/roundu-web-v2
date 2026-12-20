import LegalPage from '@/components/LegalPage';

export const metadata = {
    title: 'Terms of Service · RoundU',
    description: 'RoundU Terms of Service: the rules and guidelines for using our platform.',
};

export default function TermsPage() {
    return (
        <LegalPage title="Terms of Service" updated="December 2026">
            <p>
                Welcome to RoundU. By using our website (roundu.in) and mobile application
                (collectively, the "Platform"), you agree to these Terms of Service. Please
                read them carefully.
            </p>

            <h2>1. About RoundU</h2>
            <p>
                RoundU is a hyperlocal home services marketplace operated by RoundU
                Technologies Private Limited, headquartered in Vellore, Tamil Nadu, India.
                We will connect customers with verified independent service providers for
                plumbing, electrical work, AC repair, cleaning, washing machine repair, car
                wash, acting drivers and expert services. RoundU is not yet taking
                bookings; we launch in Coimbatore in 2027.
            </p>

            <h2>2. Eligibility</h2>
            <p>
                You must be at least 18 years old to create an account. By signing up, you
                confirm that all information you provide is accurate and that you have the
                legal capacity to enter into this agreement.
            </p>

            <h2>3. Account Registration</h2>
            <p>
                To use RoundU, you must verify your phone number via OTP. You are
                responsible for all activities under your account. Notify us immediately
                if you suspect unauthorized access.
            </p>

            <h2>4. Service Bookings</h2>
            <p>
                RoundU is a marketplace platform. We do not provide services directly.
                All services are performed by independent providers who set their own
                prices and schedules. Once a provider accepts your booking, a contract is
                formed between you and the provider, with RoundU acting as the facilitator.
            </p>

            <h3>4.1 Prices and Payments</h3>
            <p>
                You see the price for the job before you book. Nothing is charged when
                you book. You pay through the app only after the job is done. If the
                provider finds extra work on site, they must quote it in the app first;
                you can approve or decline it, and no extra work starts without your
                approval. RoundU charges providers a platform fee of 18% on every
                completed booking.
            </p>
            <p>
                Customers earn up to 5% cashback on every paid booking, automatically
                credited to their RoundU Wallet. Credits are non-transferable and cannot
                be converted to cash.
            </p>

            <h2>5. Cancellation Policy</h2>
            <p>
                Because nothing is charged at booking, you can cancel a booking at any
                time before the job starts at no cost.
            </p>
            <p>
                If a provider cancels an accepted booking, you are charged nothing and we
                offer to find you another provider. The provider pays a penalty, and
                providers who cancel 3 or more bookings are suspended pending review.
            </p>

            <h3>5.1 Rework Guarantee</h3>
            <p>
                If a job is not done properly, report it in the app within 7 days with
                photos. We will send the same or another provider to fix it at no extra
                cost. If it cannot be fixed, you get a full refund for that job. See
                the <a href="/refund">Refund Policy</a> and <a href="/safety">Safety</a> page.
            </p>

            <h2>6. Provider Verification</h2>
            <p>
                All providers undergo identity verification through DigiLocker (Aadhaar
                and PAN) and are onboarded in person. Apart from the Rework Guarantee in
                section 5.1, RoundU does not guarantee the quality of work performed. You are responsible for assessing each provider through their
                ratings, reviews, video profile, and portfolio before booking.
            </p>

            <h2>7. User Conduct</h2>
            <p>You agree not to:</p>
            <ul>
                <li>Use the Platform for any unlawful purpose</li>
                <li>Harass, threaten, or abuse other users or providers</li>
                <li>Bypass the platform to arrange services directly with providers (this is detected via our GPS monitoring system)</li>
                <li>Upload false information, fake reviews, or misleading content</li>
                <li>Attempt to reverse-engineer or hack the Platform</li>
            </ul>

            <h2>8. Intellectual Property</h2>
            <p>
                All content on the Platform, including the RoundU name, logo, design,
                and software, is the property of RoundU Technologies Private Limited and
                protected by Indian and international copyright laws.
            </p>

            <h2>9. Limitation of Liability</h2>
            <p>
                RoundU is provided "as is" without warranties. We are not liable for any
                damages arising from the use of the Platform or services performed by
                providers, except as required by Indian law. Our maximum liability is
                limited to the platform fee paid by you for the disputed booking.
            </p>

            <h2>10. Dispute Resolution</h2>
            <p>
                Any disputes will be resolved through good-faith negotiation first. If
                unresolved, disputes will be subject to the exclusive jurisdiction of the
                courts in Vellore, Tamil Nadu, India.
            </p>

            <h2>11. Changes to Terms</h2>
            <p>
                We may update these Terms periodically. We will notify users of material
                changes via email or in-app notification. Continued use of the Platform
                after changes constitutes acceptance.
            </p>

            <h2>12. Contact Us</h2>
            <p>
                For questions about these Terms, contact us at{' '}
                <a href="mailto:admin@roundu.in">admin@roundu.in</a>.
            </p>
        </LegalPage>
    );
}
