import {
  Award,
  CheckCircle2,
  Clock,
  Cpu,
  FileCheck2,
  GraduationCap,
  Leaf,
  Lock,
  MapPin,
  ShieldAlert,
  ShieldCheck,
  UserPlus,
  Users,
  Utensils,
} from 'lucide-react';
import { useState } from 'react';
import { DietBadge } from '../components/ui/DietBadge';
import { useCampusLoop } from '../context/CampusLoopContext';
import { AMBASSADOR_DATA } from '../data/campusSocial';

type StudentZoneSection = 'hub' | 'ambassador' | 'privacy';

export function CampusHubDashboardPage() {
  const {
    setActiveTab,
    setActiveVertical,
    dropPoint,
    isCampusAccessExpired,
    setIsCampusAccessExpired,
    foodBuddies,
    connectFoodBuddy,
    rescueMeals,
    consentOrdering,
    setConsentOrdering,
    consentSocialBuddy,
    setConsentSocialBuddy,
    consentCampusOffers,
    setConsentCampusOffers,
    withdrawAllOptionalConsent,
    privacyRequests,
    submitPrivacyRequest,
  } = useCampusLoop();

  const [section, setSection] = useState<StudentZoneSection>('hub');

  // Expired Student Zone Access Gate
  if (isCampusAccessExpired) {
    return (
      <div className="p-4 space-y-4">
        <div className="rounded-3xl border border-red-200 bg-white p-6 text-center shadow-sm space-y-3">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <span className="inline-block rounded-full bg-red-50 px-3 py-1 text-[11px] font-extrabold text-red-700">
            Institutional Tenure Ended
          </span>
          <h1 className="text-lg font-extrabold text-ink">Student Zone Access Expired</h1>
          <p className="text-xs leading-relaxed text-muted">
            Student Zone is available only during your verified institutional tenure at{' '}
            <strong>Great Lakes Chennai</strong> (Aug 2026 – May 2027). Your regular Swiggy
            application remains fully accessible.
          </p>
          <div className="rounded-xl bg-canvas p-3 text-left text-[11px] text-muted space-y-1">
            <div className="flex justify-between">
              <span>Access Start Date</span>
              <span className="font-bold text-ink">August 2026</span>
            </div>
            <div className="flex justify-between">
              <span>Access End Date</span>
              <span className="font-bold text-red-600">May 2027 (Expired)</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveVertical('food');
              setActiveTab('home');
            }}
            className="w-full rounded-2xl bg-brand py-3 text-xs font-extrabold text-white"
          >
            Continue to Regular Swiggy Food
          </button>
          <button
            type="button"
            onClick={() => setIsCampusAccessExpired(false)}
            className="w-full rounded-xl border border-ink/15 py-2 text-[11px] font-bold text-muted"
          >
            Restore Active Student Tenure (Demo)
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 p-3.5">
      {/* Student Zone | Great Lakes Chennai Header */}
      <div className="rounded-2xl bg-gradient-to-br from-[#282C3F] to-[#3B415C] p-4 text-white shadow-sm">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-extrabold text-emerald-300">
            <ShieldCheck className="h-3 w-3" /> Verified Institutional Member
          </span>
          <GraduationCap className="h-5 w-5 text-[#FFE500]" />
        </div>
        <h1 className="mt-2 text-base font-extrabold">
          Student Zone | Great Lakes Chennai
        </h1>
        <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-white/80">
          <MapPin className="h-3 w-3 text-brand" /> {dropPoint}
        </p>

        {/* Validity Indicator */}
        <div className="mt-3 rounded-xl bg-white/10 p-2.5 text-[11px] space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-bold text-emerald-300">
              Student Zone access valid until: May 2027
            </span>
          </div>
          <div className="flex items-center justify-between text-[10px] text-white/75">
            <span>Start: Aug 2026 • End: May 2027</span>
            <button
              type="button"
              onClick={() => setIsCampusAccessExpired(true)}
              className="underline hover:text-white"
            >
              Simulate Expiry
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Service Carousel inside Student Zone */}
      <section className="space-y-2">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-muted">
          Campus Services
        </h2>
        <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setActiveTab('prebook')}
            className="w-28 shrink-0 rounded-2xl border border-brand/20 bg-salt/60 p-3 text-left"
          >
            <Utensils className="h-4 w-4 text-brand" />
            <p className="mt-1.5 text-xs font-extrabold text-ink">Campus Food</p>
            <p className="text-[10px] font-bold text-brand">Pre-book Open</p>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('rescue')}
            className="w-28 shrink-0 rounded-2xl border border-emerald-200 bg-[#E8F8F0] p-3 text-left"
          >
            <Leaf className="h-4 w-4 text-emerald-700" />
            <p className="mt-1.5 text-xs font-extrabold text-ink">Food Rescue</p>
            <p className="text-[10px] font-bold text-emerald-700">
              {rescueMeals.filter((m) => m.portionsLeft > 0).length} Deals
            </p>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('vending')}
            className="w-28 shrink-0 rounded-2xl border border-indigo-200 bg-[#EEF2FF] p-3 text-left"
          >
            <Cpu className="h-4 w-4 text-indigo-700" />
            <p className="mt-1.5 text-xs font-extrabold text-ink">Vending</p>
            <p className="text-[10px] font-bold text-indigo-700">4 Campus Pods</p>
          </button>

          <button
            type="button"
            onClick={() => setSection('hub')}
            className={`w-28 shrink-0 rounded-2xl border p-3 text-left ${
              section === 'hub' ? 'border-brand bg-white' : 'border-ink/10 bg-white'
            }`}
          >
            <Users className="h-4 w-4 text-brand" />
            <p className="mt-1.5 text-xs font-extrabold text-ink">Food Buddy</p>
            <p className="text-[10px] text-muted">Student Hub</p>
          </button>

          <button
            type="button"
            onClick={() => setSection('ambassador')}
            className={`w-32 shrink-0 rounded-2xl border p-3 text-left ${
              section === 'ambassador' ? 'border-brand bg-white' : 'border-ink/10 bg-white'
            }`}
          >
            <Award className="h-4 w-4 text-brand" />
            <p className="mt-1.5 text-xs font-extrabold text-ink">Ambassador</p>
            <p className="text-[9px] font-bold text-brand">Ambassador Only</p>
          </button>

          <button
            type="button"
            onClick={() => setSection('privacy')}
            className={`w-32 shrink-0 rounded-2xl border p-3 text-left ${
              section === 'privacy' ? 'border-brand bg-white' : 'border-ink/10 bg-white'
            }`}
          >
            <ShieldCheck className="h-4 w-4 text-[#1BA672]" />
            <p className="mt-1.5 text-xs font-extrabold text-ink">Privacy &amp; Data</p>
            <p className="text-[10px] text-muted">DPDP Controls</p>
          </button>
        </div>
      </section>

      {/* Sub-view Switcher Pills */}
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-ink/10 bg-white p-1">
        {(
          [
            ['hub', 'Food Buddy'],
            ['ambassador', 'Ambassador'],
            ['privacy', 'Privacy & Data'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setSection(id)}
            className={`rounded-xl py-2 text-[11px] font-extrabold transition ${
              section === id ? 'bg-brand text-white' : 'text-muted hover:text-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* SECTION 1: FIND A FOOD BUDDY */}
      {section === 'hub' && (
        <section className="space-y-2.5">
          <div>
            <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-ink">
              <Users className="h-4 w-4 text-brand" /> Find a Food Buddy
            </h2>
            <p className="text-[11px] text-muted">
              Connect with Great Lakes peers looking for lunch or dinner companions
            </p>
          </div>

          <div className="space-y-2.5">
            {foodBuddies.map((buddy) => (
              <div
                key={buddy.id}
                className="rounded-2xl border border-ink/10 bg-white p-3.5 shadow-xs space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <DietBadge diet={buddy.diet} showLabel={false} />
                      <span className="text-xs font-extrabold text-ink">{buddy.studentName}</span>
                      <span className="text-[10px] text-muted">• {buddy.cohort}</span>
                    </div>
                    <p className="mt-0.5 text-[11px] font-bold text-brand">
                      {buddy.mealPreference} • {buddy.preferredTime}
                    </p>
                  </div>

                  {buddy.connectionStatus === 'none' ? (
                    <button
                      type="button"
                      onClick={() => connectFoodBuddy(buddy.id)}
                      className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-brand px-3 py-1.5 text-[11px] font-extrabold text-white hover:bg-brand-hover"
                    >
                      <UserPlus className="h-3 w-3" /> Connect
                    </button>
                  ) : buddy.connectionStatus === 'pending' ? (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-800">
                      <Clock className="h-3 w-3" /> Request Sent
                    </span>
                  ) : (
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-emerald-50 px-2.5 py-1 text-[10px] font-bold text-[#1BA672]">
                      <CheckCircle2 className="h-3 w-3" /> Connected
                    </span>
                  )}
                </div>

                <p className="text-xs text-ink/85">{buddy.introMessage}</p>
                <p className="inline-flex items-center gap-1 text-[10px] text-muted">
                  <MapPin className="h-3 w-3 text-brand" /> {buddy.campusLocation}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 2: CAMPUS AMBASSADOR (Explicitly labelled) */}
      {section === 'ambassador' && (
        <section className="rounded-2xl border-2 border-brand/30 bg-white p-4 space-y-3 shadow-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-brand px-2.5 py-0.5 text-[10px] font-extrabold text-white">
              <Lock className="h-3 w-3" /> Enabled only for Campus Ambassador.
            </span>
            <Award className="h-5 w-5 text-brand" />
          </div>

          <div>
            <h2 className="text-sm font-extrabold text-ink">
              {AMBASSADOR_DATA.name} • Campus Ambassador
            </h2>
            <p className="text-[11px] text-muted">
              Referral Code: <strong className="text-ink">{AMBASSADOR_DATA.referralCode}</strong>{' '}
              • Restricted to authorised campus ambassadors
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="rounded-xl bg-canvas p-2.5">
              <p className="text-base font-extrabold text-ink">
                {AMBASSADOR_DATA.registrationsCount}
              </p>
              <p className="text-[10px] text-muted">Student Participation</p>
            </div>
            <div className="rounded-xl bg-canvas p-2.5">
              <p className="text-base font-extrabold text-brand">
                {AMBASSADOR_DATA.referralsCount}
              </p>
              <p className="text-[10px] text-muted">Referral Activity</p>
            </div>
            <div className="rounded-xl bg-canvas p-2.5">
              <p className="text-base font-extrabold text-[#1BA672]">
                {AMBASSADOR_DATA.rescueMealsPromoted}
              </p>
              <p className="text-[10px] text-muted">Food Rescue Promoted</p>
            </div>
            <div className="rounded-xl bg-canvas p-2.5">
              <p className="text-base font-extrabold text-ink">
                {AMBASSADOR_DATA.pointsEarned}
              </p>
              <p className="text-[10px] text-muted">Incentive Points</p>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-extrabold text-ink">
              Campaign Announcements &amp; Performance
            </p>
            {AMBASSADOR_DATA.campaigns.map((c) => (
              <div key={c.id} className="rounded-xl bg-canvas p-2.5 text-[11px]">
                <div className="flex justify-between font-bold text-ink">
                  <span>{c.title}</span>
                  <span className="text-muted">{c.dates}</span>
                </div>
                <p className="font-semibold text-brand">{c.participation}</p>
              </div>
            ))}
          </div>

          <div className="space-y-1.5">
            <p className="text-[11px] font-extrabold text-ink">Rewards &amp; Incentives</p>
            {AMBASSADOR_DATA.rewards.map((r) => (
              <div
                key={r.title}
                className="flex items-center justify-between rounded-xl bg-canvas p-2.5 text-[11px]"
              >
                <div>
                  <p className="font-bold text-ink">{r.title}</p>
                  <p className="text-[10px] text-muted">{r.progress}</p>
                </div>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    r.status === 'Unlocked'
                      ? 'bg-emerald-50 text-[#1BA672]'
                      : 'bg-salt text-brand'
                  }`}
                >
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SECTION 3: DPDP PRIVACY & YOUR DATA */}
      {section === 'privacy' && (
        <section className="space-y-3">
          <div className="rounded-2xl border border-ink/10 bg-white p-4 space-y-2">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#1BA672]" />
              <h2 className="text-sm font-extrabold text-ink">Privacy &amp; Your Data</h2>
            </div>
            <p className="text-[11px] leading-relaxed text-muted">
              Designed to align with India&apos;s Digital Personal Data Protection Act, 2023.
              Institutional verification confirms active Great Lakes Chennai enrolment (Aug 2026 –
              May 2027) without exposing academic records.
            </p>
            <div className="rounded-xl bg-canvas p-2.5 text-[10px] text-muted space-y-1">
              <p>
                <strong className="text-ink">Data Collected:</strong> Campus email verification,
                campus drop point, order history, and optional Food Buddy preferences.
              </p>
              <p>
                <strong className="text-ink">Retention:</strong> Retained during active institutional
                tenure or until consent withdrawal / erasure request, subject to legal obligations.
              </p>
            </div>
          </div>

          {/* Purpose-Specific Consent Management */}
          <div className="rounded-2xl border border-ink/10 bg-white p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold text-ink">Purpose-Specific Consent</h3>
              <button
                type="button"
                onClick={withdrawAllOptionalConsent}
                className="text-[10px] font-bold text-red-600 underline"
              >
                Withdraw Optional
              </button>
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-xl bg-canvas p-2.5 text-xs">
              <div className="pr-2">
                <p className="font-bold text-ink">Campus Food &amp; Delivery Fulfilment</p>
                <p className="text-[10px] text-muted">
                  Process orders, pre-bookings, and campus drop-point routing
                </p>
              </div>
              <input
                type="checkbox"
                checked={consentOrdering}
                onChange={(e) => setConsentOrdering(e.target.checked)}
                className="h-4 w-4 accent-[#1BA672]"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl bg-canvas p-2.5 text-xs">
              <div className="pr-2">
                <p className="font-bold text-ink">Find a Food Buddy Discovery</p>
                <p className="text-[10px] text-muted">
                  Show your meal preference &amp; time to fellow opted-in students
                </p>
              </div>
              <input
                type="checkbox"
                checked={consentSocialBuddy}
                onChange={(e) => setConsentSocialBuddy(e.target.checked)}
                className="h-4 w-4 accent-[#1BA672]"
              />
            </label>

            <label className="flex cursor-pointer items-center justify-between rounded-xl bg-canvas p-2.5 text-xs">
              <div className="pr-2">
                <p className="font-bold text-ink">Campus Offers &amp; Food Rescue Alerts</p>
                <p className="text-[10px] text-muted">
                  Notify about 40% off surplus meals and Lunch Pre-booking windows
                </p>
              </div>
              <input
                type="checkbox"
                checked={consentCampusOffers}
                onChange={(e) => setConsentCampusOffers(e.target.checked)}
                className="h-4 w-4 accent-[#1BA672]"
              />
            </label>
          </div>

          {/* Data Principal Rights Requests */}
          <div className="rounded-2xl border border-ink/10 bg-white p-4 space-y-2.5">
            <h3 className="text-xs font-extrabold text-ink">Your Data Rights (Simulated)</h3>
            <div className="grid grid-cols-3 gap-2">
              {(['Access', 'Correction', 'Erasure'] as const).map((reqType) => (
                <button
                  key={reqType}
                  type="button"
                  onClick={() => submitPrivacyRequest(reqType)}
                  className="rounded-xl border border-ink/15 bg-canvas py-2 text-[11px] font-bold text-ink hover:border-brand hover:text-brand"
                >
                  Request {reqType}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-muted">
              Erasure requests are processed subject to applicable legal and tax retention
              requirements.
            </p>

            {privacyRequests.length > 0 && (
              <div className="space-y-1.5 pt-1">
                {privacyRequests.slice(0, 3).map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between rounded-lg bg-[#E8F8F0] px-2.5 py-1.5 text-[10px] font-semibold text-emerald-900"
                  >
                    <span className="inline-flex items-center gap-1">
                      <FileCheck2 className="h-3 w-3" /> {r.type} Request ({r.id})
                    </span>
                    <span>{r.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
