"use client";

import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import { useSiteContent } from "./ContentProvider";

export default function PrivacyPage() {
  const { brand } = useSiteContent();
  return <><SiteHeader /><main id="main-content" className="section container privacy-page"><p className="eyebrow">Your information</p><h1>Privacy notice</h1><p>This notice explains how information shared through the {brand.name} website is used when you contact us.</p>
    <h2>What you share with us</h2><p>The enquiry form asks for your name, email address, phone number, and the service you are interested in. You may also share a preferred country, course, role, or business priority. The page you submit from is recorded to help us understand your enquiry. Please do not include identity documents, payment details, or sensitive information in the form.</p>
    <h2>How your enquiry is used</h2><p>We use these details to respond to your request, understand your needs, and organise follow-up. Authorised administrators can add internal notes, assign an advisor, and record the enquiry status. Submitting an enquiry does not sign you up for a marketing newsletter.</p>
    <h2>Storage and service providers</h2><p>When online enquiries are enabled, submissions are stored using Google Firebase. Where enquiry email alerts are configured, the business inbox receives an alert through the email delivery provider. Only authorised administrators can access the website’s enquiry management area. Technical providers may process information to deliver these services.</p>
    <h2>Your choices</h2><p>You can contact us to ask about your enquiry, correct information, request deletion, or ask us to stop following up. Email <a href={`mailto:${brand.email}`}>{brand.email}</a> and tell us what you would like us to do. Please avoid sending sensitive documents with your request.</p>
    <h2>External links</h2><p>If you choose an email, WhatsApp, map, or social media link, you will use that provider’s service. Its own privacy terms apply. Website images are illustrative unless identified otherwise.</p>
    <h2>Questions about this notice</h2><p>Contact <a href={`mailto:${brand.email}`}>{brand.email}</a> for questions about the information you share with {brand.name}.</p>
  </main><SiteFooter /></>;
}
