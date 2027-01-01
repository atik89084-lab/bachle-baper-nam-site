import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Loader2,
  LogIn,
  LogOut,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  Star,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { Language, SITE_CONFIG } from '../config/siteConfig';
import { TranslationContent } from '../data/translations';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';

interface PlayStoreReviewsSectionProps {
  lang: Language;
  t: TranslationContent;
}

interface ReviewRecord {
  id: string;
  authorId: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAtMs: number;
  updatedAtMs: number;
}

type SortOrder = 'newest' | 'highest' | 'lowest';

const ADMIN_EMAIL = 'atik89084@gmail.com';
const REVIEWS_COLLECTION = 'reviews';

function toMillis(val: unknown): number {
  if (val instanceof Timestamp) {
    return val.toMillis();
  }
  if (
    val &&
    typeof val === 'object' &&
    'toMillis' in val &&
    typeof (val as { toMillis: unknown }).toMillis === 'function'
  ) {
    return (val as { toMillis: () => number }).toMillis();
  }
  return Date.now();
}

function isOfflineOrTransient(err: unknown): boolean {
  if (!err || typeof err !== 'object') return false;
  const code = 'code' in err ? String((err as { code: unknown }).code) : '';
  const msg = err instanceof Error ? err.message.toLowerCase() : '';
  return (
    code === 'unavailable' ||
    msg.includes('the client is offline') ||
    msg.includes('network-request-failed')
  );
}

const StarRow: React.FC<{ rating: number; sizeClass?: string }> = ({
  rating,
  sizeClass = 'w-4 h-4',
}) => {
  return (
    <div className="inline-flex items-center gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((star) => {
        const fillPercent = Math.max(0, Math.min(1, rating - (star - 1))) * 100;
        return (
          <span key={star} className={`relative inline-block ${sizeClass}`}>
            <Star
              className={`${sizeClass} text-neutral-300 dark:text-white/15`}
            />
            {fillPercent > 0 && (
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercent}%` }}
              >
                <Star
                  className={`${sizeClass} text-[#01875F] fill-[#01875F] dark:text-[#34D399] dark:fill-[#34D399]`}
                />
              </span>
            )}
          </span>
        );
      })}
    </div>
  );
};

export const PlayStoreReviewsSection: React.FC<PlayStoreReviewsSectionProps> = ({
  lang,
  t,
}) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);

  const [reviews, setReviews] = useState<ReviewRecord[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [boundaryError, setBoundaryError] = useState<Error | null>(null);

  const [myExistingReview, setMyExistingReview] = useState<ReviewRecord | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const [selectedStar, setSelectedStar] = useState<number>(0);
  const [hoverStar, setHoverStar] = useState<number>(0);
  const [displayName, setDisplayName] = useState<string>('');
  const [comment, setComment] = useState<string>('');

  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);

  const [starFilter, setStarFilter] = useState<number | 'all'>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');

  if (boundaryError) {
    throw boundaryError;
  }

  const isAdmin = Boolean(
    user?.emailVerified && user.email?.toLowerCase() === ADMIN_EMAIL
  );

  const loadReviews = useCallback(async () => {
    setLoadingReviews(true);
    setLoadError(false);
    try {
      const q = query(
        collection(db, REVIEWS_COLLECTION),
        orderBy('updatedAt', 'desc'),
        limit(50)
      );
      const snap = await getDocs(q);
      const items: ReviewRecord[] = [];
      snap.forEach((docSnap) => {
        const data = docSnap.data();
        if (
          typeof data.authorName === 'string' &&
          typeof data.rating === 'number'
        ) {
          items.push({
            id: docSnap.id,
            authorId: typeof data.authorId === 'string' ? data.authorId : docSnap.id,
            authorName: data.authorName,
            rating: data.rating,
            comment: typeof data.comment === 'string' ? data.comment : '',
            createdAtMs: toMillis(data.createdAt),
            updatedAtMs: toMillis(data.updatedAt),
          });
        }
      });
      setReviews(items);
    } catch (error) {
      if (isOfflineOrTransient(error)) {
        setLoadError(true);
      } else {
        try {
          handleFirestoreError(error, OperationType.LIST, REVIEWS_COLLECTION);
        } catch (wrapped) {
          setBoundaryError(
            wrapped instanceof Error ? wrapped : new Error(String(wrapped))
          );
        }
      }
    } finally {
      setLoadingReviews(false);
    }
  }, []);

  const loadUserReview = useCallback(async (currentUser: User) => {
    const path = `${REVIEWS_COLLECTION}/${currentUser.uid}`;
    try {
      const snap = await getDoc(doc(db, REVIEWS_COLLECTION, currentUser.uid));
      if (snap.exists()) {
        const data = snap.data();
        const mine: ReviewRecord = {
          id: snap.id,
          authorId: typeof data.authorId === 'string' ? data.authorId : snap.id,
          authorName:
            typeof data.authorName === 'string'
              ? data.authorName
              : currentUser.displayName || 'Player',
          rating: typeof data.rating === 'number' ? data.rating : 5,
          comment: typeof data.comment === 'string' ? data.comment : '',
          createdAtMs: toMillis(data.createdAt),
          updatedAtMs: toMillis(data.updatedAt),
        };
        setMyExistingReview(mine);
        setSelectedStar(mine.rating);
        setDisplayName(mine.authorName);
        setComment(mine.comment);
        setIsEditing(false);
      } else {
        setMyExistingReview(null);
        setDisplayName((prev) => prev || currentUser.displayName?.slice(0, 60) || '');
        setIsEditing(false);
      }
    } catch (error) {
      if (!isOfflineOrTransient(error)) {
        try {
          handleFirestoreError(error, OperationType.GET, path);
        } catch (wrapped) {
          setBoundaryError(
            wrapped instanceof Error ? wrapped : new Error(String(wrapped))
          );
        }
      }
    }
  }, []);

  useEffect(() => {
    void loadReviews();
  }, [loadReviews]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      setFormError(null);
      if (nextUser) {
        void loadUserReview(nextUser);
      } else {
        setMyExistingReview(null);
        setIsEditing(false);
        setComment('');
      }
    });
    return unsub;
  }, [loadUserReview]);

  const handleGoogleSignIn = async (preselectStar?: number) => {
    if (preselectStar) {
      setSelectedStar(preselectStar);
    }
    setAuthNotice(null);
    setFormError(null);
    setAuthBusy(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const code =
        error && typeof error === 'object' && 'code' in error
          ? String((error as { code: unknown }).code)
          : '';
      if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') {
        setAuthNotice(
          lang === 'bn'
            ? 'Google লগইন সম্পন্ন করা যায়নি। অনুগ্রহ করে পপ-আপ অনুমতি দিয়ে আবার চেষ্টা করুন।'
            : 'Could not complete Google Sign-In. Please allow popups and try again.'
        );
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    setFormSuccess(null);
    setFormError(null);
    setAuthNotice(null);
    await signOut(auth);
    setSelectedStar(0);
    setDisplayName('');
    setComment('');
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    if (!user) {
      await handleGoogleSignIn(selectedStar || undefined);
      return;
    }

    if (!user.emailVerified) {
      setFormError(t.reviews.unverifiedEmailError);
      return;
    }

    if (!Number.isInteger(selectedStar) || selectedStar < 1 || selectedStar > 5) {
      setFormError(t.reviews.validationStarRequired);
      return;
    }

    const cleanName = displayName.trim();
    if (cleanName.length < 1 || cleanName.length > 60) {
      setFormError(t.reviews.validationNameRequired);
      return;
    }

    const cleanComment = comment.trim();
    if (cleanComment.length > 500) {
      setFormError(t.reviews.validationCommentTooLong);
      return;
    }

    setSubmitting(true);
    const docPath = `${REVIEWS_COLLECTION}/${user.uid}`;
    const docRef = doc(db, REVIEWS_COLLECTION, user.uid);
    const updating = Boolean(myExistingReview);

    try {
      if (updating) {
        await updateDoc(docRef, {
          authorName: cleanName,
          rating: selectedStar,
          comment: cleanComment,
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(docRef, {
          authorId: user.uid,
          authorName: cleanName,
          rating: selectedStar,
          comment: cleanComment,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }

      setFormSuccess(
        updating ? t.reviews.updateSuccessMsg : t.reviews.submitSuccessMsg
      );
      setIsEditing(false);
      await Promise.all([loadReviews(), loadUserReview(user)]);
    } catch (error) {
      if (isOfflineOrTransient(error)) {
        setFormError(t.reviews.loadErrorMsg);
      } else {
        try {
          handleFirestoreError(
            error,
            updating ? OperationType.UPDATE : OperationType.CREATE,
            docPath
          );
        } catch (wrapped) {
          setBoundaryError(
            wrapped instanceof Error ? wrapped : new Error(String(wrapped))
          );
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReview = async (targetId: string) => {
    if (!user) return;
    setDeletingId(targetId);
    setFormError(null);
    setFormSuccess(null);
    const docPath = `${REVIEWS_COLLECTION}/${targetId}`;

    try {
      await deleteDoc(doc(db, REVIEWS_COLLECTION, targetId));
      setConfirmDeleteId(null);
      if (targetId === user.uid) {
        setMyExistingReview(null);
        setSelectedStar(0);
        setComment('');
        setIsEditing(false);
      }
      setFormSuccess(t.reviews.deleteSuccessMsg);
      await loadReviews();
    } catch (error) {
      if (isOfflineOrTransient(error)) {
        setFormError(t.reviews.loadErrorMsg);
      } else {
        try {
          handleFirestoreError(error, OperationType.DELETE, docPath);
        } catch (wrapped) {
          setBoundaryError(
            wrapped instanceof Error ? wrapped : new Error(String(wrapped))
          );
        }
      }
    } finally {
      setDeletingId(null);
    }
  };

  const startEditingMyReview = () => {
    if (!myExistingReview) return;
    setSelectedStar(myExistingReview.rating);
    setDisplayName(myExistingReview.authorName);
    setComment(myExistingReview.comment);
    setFormError(null);
    setFormSuccess(null);
    setIsEditing(true);
  };

  const stats = useMemo(() => {
    const counts: Record<1 | 2 | 3 | 4 | 5, number> = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
    };
    let sum = 0;
    for (const item of reviews) {
      const r = Math.min(5, Math.max(1, Math.round(item.rating))) as
        | 1
        | 2
        | 3
        | 4
        | 5;
      counts[r] += 1;
      sum += item.rating;
    }
    const total = reviews.length;
    const average = total > 0 ? sum / total : 0;
    return { counts, total, average };
  }, [reviews]);

  const filteredReviews = useMemo(() => {
    const base =
      starFilter === 'all'
        ? [...reviews]
        : reviews.filter((r) => Math.round(r.rating) === starFilter);

    base.sort((a, b) => {
      if (sortOrder === 'highest') {
        return b.rating - a.rating || b.updatedAtMs - a.updatedAtMs;
      }
      if (sortOrder === 'lowest') {
        return a.rating - b.rating || b.updatedAtMs - a.updatedAtMs;
      }
      return b.updatedAtMs - a.updatedAtMs;
    });
    return base;
  }, [reviews, starFilter, sortOrder]);

  const formatDate = (ms: number) => {
    try {
      return new Intl.DateTimeFormat(lang === 'bn' ? 'bn-BD' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(new Date(ms));
    } catch {
      return t.reviews.justNow;
    }
  };

  const activeStar = hoverStar || selectedStar;

  return (
    <section
      id="reviews"
      className="py-20 sm:py-24 border-t border-neutral-200 dark:border-white/[0.08] bg-neutral-50 dark:bg-[#0E0E0E] transition-colors duration-200"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Heading */}
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-red-50 dark:bg-[#E53935]/12 border border-red-200/80 dark:border-[#E53935]/25 text-xs font-semibold tracking-wide text-red-700 dark:text-[#FF7875]">
            <span className="w-1.5 h-1.5 rounded-xs bg-[#E53935]" aria-hidden="true" />
            <span>{t.reviews.kicker}</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-neutral-950 dark:text-white">
            {t.reviews.heading}
          </h2>
          <p className="text-base text-neutral-600 dark:text-[#A3A3A3] leading-relaxed">
            {t.reviews.subheading}
          </p>
        </div>

        {/* Play Store App Header Summary Card */}
        <div className="rounded-2xl bg-white dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] shadow-xs dark:shadow-none p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-neutral-200 dark:border-white/[0.12] bg-neutral-100 dark:bg-[#0B0B0B] shrink-0 shadow-xs">
                <img
                  src={SITE_CONFIG.brand.emblemSrc}
                  alt={SITE_CONFIG.brand.enName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.14]"
                />
              </div>
              <div className="space-y-1.5 min-w-0">
                <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-[#01875F]/20 border border-emerald-200/80 dark:border-[#01875F]/35 text-[11px] font-semibold text-[#01875F] dark:text-[#34D399]">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.reviews.storeBadge}</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-neutral-950 dark:text-white truncate">
                  {t.reviews.appTitle}
                </h3>
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-neutral-600 dark:text-[#A3A3A3]">
                  <span className="font-medium text-[#01875F] dark:text-[#34D399]">
                    {t.reviews.developerBy}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{t.reviews.androidFreeTag}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-neutral-800 dark:text-[#E5E5E5]">
                    {t.reviews.playStoreComingSoon}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:gap-6 pt-4 sm:pt-0 border-t sm:border-t-0 border-neutral-200 dark:border-white/[0.08]">
              <div className="text-left sm:text-right">
                <div className="flex items-baseline gap-1.5 sm:justify-end">
                  <span className="font-display text-3xl sm:text-4xl font-bold tabular-nums text-neutral-950 dark:text-white">
                    {stats.total > 0 ? stats.average.toFixed(1) : '0.0'}
                  </span>
                  <Star
                    className="w-5 h-5 text-[#01875F] fill-[#01875F] dark:text-[#34D399] dark:fill-[#34D399] self-center"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-xs text-neutral-500 dark:text-[#8E8E8E] tabular-nums">
                  {stats.total === 0
                    ? t.reviews.noRatingsYet
                    : `${stats.total} ${
                        stats.total === 1
                          ? t.reviews.singleReviewSuffix
                          : t.reviews.totalReviewsSuffix
                      }`}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Play Store Rating Breakdown + Interactive Rate Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Play Store 5->1 Rating Distribution Bars */}
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] shadow-xs dark:shadow-none p-6 sm:p-7 space-y-6">
            <div className="flex items-center gap-6">
              <div className="space-y-1.5 shrink-0">
                <p className="font-display text-5xl font-bold tracking-tight tabular-nums text-neutral-950 dark:text-white">
                  {stats.total > 0 ? stats.average.toFixed(1) : '0.0'}
                </p>
                <StarRow rating={stats.average} sizeClass="w-4 h-4" />
                <p className="text-xs text-neutral-500 dark:text-[#8E8E8E] tabular-nums pt-0.5">
                  {stats.total > 0
                    ? `${stats.total} ${
                        stats.total === 1
                          ? t.reviews.singleReviewSuffix
                          : t.reviews.totalReviewsSuffix
                      }`
                    : t.reviews.noRatingsYet}
                </p>
              </div>

              <div className="flex-1 space-y-2">
                {([5, 4, 3, 2, 1] as const).map((starLevel) => {
                  const count = stats.counts[starLevel];
                  const pct =
                    stats.total > 0 ? Math.round((count / stats.total) * 100) : 0;
                  const isFiltered = starFilter === starLevel;
                  return (
                    <button
                      key={starLevel}
                      type="button"
                      onClick={() =>
                        setStarFilter((prev) =>
                          prev === starLevel ? 'all' : starLevel
                        )
                      }
                      aria-pressed={isFiltered}
                      className={`w-full flex items-center gap-2.5 text-xs group cursor-pointer rounded-md px-1.5 py-0.5 transition-colors ${
                        isFiltered
                          ? 'bg-emerald-50 dark:bg-[#01875F]/20'
                          : 'hover:bg-neutral-100 dark:hover:bg-white/[0.05]'
                      }`}
                    >
                      <span className="w-3 font-semibold text-neutral-700 dark:text-[#D4D4D4] tabular-nums text-right">
                        {starLevel}
                      </span>
                      <div className="flex-1 h-2.5 rounded-full bg-neutral-200 dark:bg-white/[0.1] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#01875F] dark:bg-[#34D399] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-7 text-[11px] text-neutral-500 dark:text-[#8E8E8E] tabular-nums text-right">
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-200 dark:border-white/[0.08] flex items-center gap-2 text-xs text-neutral-500 dark:text-[#8E8E8E]">
              <ShieldCheck
                className="w-4 h-4 text-[#01875F] dark:text-[#34D399] shrink-0"
                aria-hidden="true"
              />
              <span>{t.reviews.verifiedReviewsNote}</span>
            </div>
          </div>

          {/* Right: Rate This Game Widget */}
          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] shadow-xs dark:shadow-none p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-lg sm:text-xl font-bold text-neutral-950 dark:text-white">
                  {myExistingReview && isEditing
                    ? t.reviews.editingReviewLabel
                    : t.reviews.rateThisGameTitle}
                </h3>
                <p className="text-sm text-neutral-600 dark:text-[#A3A3A3]">
                  {t.reviews.rateThisGamePrompt}
                </p>
              </div>

              {authReady && user && (
                <div className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-neutral-50 dark:bg-[#0B0B0B] border border-neutral-200 dark:border-white/[0.08]">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt=""
                      referrerPolicy="no-referrer"
                      className="w-6 h-6 rounded-full object-cover"
                    />
                  ) : (
                    <UserIcon
                      className="w-4 h-4 text-neutral-500 dark:text-[#A3A3A3]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="text-xs font-medium text-neutral-700 dark:text-[#D4D4D4] max-w-[140px] truncate">
                    {user.displayName || user.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    title={t.reviews.signOut}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-[#E53935] dark:text-[#8E8E8E] dark:hover:text-[#FF7875] transition-colors cursor-pointer pl-1 border-l border-neutral-200 dark:border-white/[0.1]"
                  >
                    <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">{t.reviews.signOut}</span>
                  </button>
                </div>
              )}
            </div>

            {formSuccess && (
              <div
                role="status"
                className="rounded-xl bg-emerald-50 dark:bg-[#01875F]/15 border border-emerald-200 dark:border-[#01875F]/35 px-4 py-3 flex items-center gap-2.5 text-sm text-emerald-900 dark:text-[#6EE7B7]"
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{formSuccess}</span>
              </div>
            )}

            {authNotice && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 dark:bg-[#E53935]/12 border border-red-200 dark:border-[#E53935]/30 px-4 py-3 text-sm text-red-800 dark:text-[#FF8A80]"
              >
                {authNotice}
              </div>
            )}

            {/* Case 1: User already has a review and is viewing it */}
            {authReady && user && myExistingReview && !isEditing ? (
              <div className="rounded-xl bg-neutral-50 dark:bg-[#0B0B0B] border border-neutral-200 dark:border-white/[0.08] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 dark:bg-[#01875F]/20 border border-emerald-200/80 dark:border-[#01875F]/35 text-xs font-semibold text-[#01875F] dark:text-[#34D399]">
                      {t.reviews.yourReviewBadge}
                    </span>
                    <StarRow rating={myExistingReview.rating} sizeClass="w-4 h-4" />
                  </div>
                  <span className="text-xs text-neutral-500 dark:text-[#8E8E8E]">
                    {formatDate(myExistingReview.updatedAtMs)}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-neutral-950 dark:text-white">
                    {myExistingReview.authorName}
                  </p>
                  {myExistingReview.comment && (
                    <p className="text-sm text-neutral-700 dark:text-[#D4D4D4] whitespace-pre-line break-words leading-relaxed">
                      {myExistingReview.comment}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={startEditingMyReview}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white hover:bg-neutral-100 dark:bg-[#141414] dark:hover:bg-[#1C1C1C] border border-neutral-200 dark:border-white/[0.12] text-xs font-semibold text-neutral-900 dark:text-white transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-[#01875F] dark:text-[#34D399]" aria-hidden="true" />
                    <span>{t.reviews.editMyReviewBtn}</span>
                  </button>

                  {confirmDeleteId === myExistingReview.id ? (
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        disabled={deletingId === myExistingReview.id}
                        onClick={() => handleDeleteReview(myExistingReview.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#E53935] hover:bg-[#D32F2F] text-white text-xs font-semibold transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {deletingId === myExistingReview.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{t.reviews.deleteReviewBtn}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-3 py-2 rounded-lg border border-neutral-200 dark:border-white/[0.12] text-xs font-medium text-neutral-700 dark:text-[#D4D4D4] cursor-pointer"
                      >
                        {t.reviews.cancelEditBtn}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(myExistingReview.id)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-50 hover:bg-red-100 dark:bg-[#E53935]/12 dark:hover:bg-[#E53935]/22 border border-red-200/80 dark:border-[#E53935]/25 text-xs font-semibold text-red-700 dark:text-[#FF7875] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t.reviews.deleteReviewBtn}</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Case 2: Interactive 5-star picker + form (or Sign-In prompt) */
              <form onSubmit={handleSubmitReview} className="space-y-5">
                {/* Interactive 5-Star Selector */}
                <div className="space-y-2">
                  <div
                    className="flex items-center gap-2 sm:gap-3"
                    onMouseLeave={() => setHoverStar(0)}
                  >
                    {[1, 2, 3, 4, 5].map((star) => {
                      const isFilled = star <= activeStar;
                      return (
                        <button
                          key={star}
                          type="button"
                          onMouseEnter={() => setHoverStar(star)}
                          onClick={() => {
                            if (!user) {
                              void handleGoogleSignIn(star);
                            } else {
                              setSelectedStar(star);
                              setFormError(null);
                            }
                          }}
                          aria-label={`${star} / 5`}
                          aria-pressed={selectedStar === star}
                          className="p-1.5 rounded-lg transition-transform duration-150 hover:scale-110 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01875F]"
                        >
                          <Star
                            className={`w-8 h-8 sm:w-9 sm:h-9 transition-colors ${
                              isFilled
                                ? 'text-[#01875F] fill-[#01875F] dark:text-[#34D399] dark:fill-[#34D399]'
                                : 'text-neutral-300 dark:text-white/20 hover:text-[#01875F]/60'
                            }`}
                          />
                        </button>
                      );
                    })}

                    {activeStar > 0 && (
                      <span className="ml-2 text-xs sm:text-sm font-semibold text-[#01875F] dark:text-[#34D399]">
                        {t.reviews.starDescriptions[activeStar - 1]}
                      </span>
                    )}
                  </div>

                  {!user && (
                    <p className="text-xs text-neutral-500 dark:text-[#8E8E8E]">
                      {t.reviews.tapStarHint}
                    </p>
                  )}
                </div>

                {!authReady ? (
                  <div className="flex items-center gap-2 text-sm text-neutral-500 dark:text-[#8E8E8E] py-2">
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>{t.reviews.loadingReviews}</span>
                  </div>
                ) : !user ? (
                  <div className="pt-1">
                    <button
                      type="button"
                      disabled={authBusy}
                      onClick={() => void handleGoogleSignIn()}
                      className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-[#01875F] hover:bg-[#016D4D] text-white font-semibold text-sm transition-colors cursor-pointer disabled:opacity-60 min-h-[44px]"
                    >
                      {authBusy ? (
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <LogIn className="w-4 h-4" aria-hidden="true" />
                      )}
                      <span>
                        {authBusy ? t.reviews.signingIn : t.reviews.signInWithGoogle}
                      </span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="review-display-name"
                        className="block text-xs font-semibold text-neutral-700 dark:text-[#D4D4D4]"
                      >
                        {t.reviews.displayNameLabel}
                      </label>
                      <input
                        id="review-display-name"
                        type="text"
                        maxLength={60}
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder={t.reviews.displayNamePlaceholder}
                        className="w-full rounded-xl bg-neutral-50 dark:bg-[#0B0B0B] border border-neutral-300 dark:border-white/[0.12] px-4 py-2.5 text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-[#666666] focus:outline-none focus:border-[#01875F] dark:focus:border-[#34D399]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="review-comment"
                          className="block text-xs font-semibold text-neutral-700 dark:text-[#D4D4D4]"
                        >
                          {t.reviews.commentLabel}
                        </label>
                        <span className="text-[11px] text-neutral-400 dark:text-[#737373] tabular-nums">
                          {comment.length}/500
                        </span>
                      </div>
                      <textarea
                        id="review-comment"
                        rows={3}
                        maxLength={500}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        placeholder={t.reviews.commentPlaceholder}
                        className="w-full rounded-xl bg-neutral-50 dark:bg-[#0B0B0B] border border-neutral-300 dark:border-white/[0.12] px-4 py-3 text-sm text-neutral-950 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-[#666666] focus:outline-none focus:border-[#01875F] dark:focus:border-[#34D399] resize-y"
                      />
                    </div>

                    {formError && (
                      <p
                        role="alert"
                        className="text-xs sm:text-sm font-medium text-[#E53935] dark:text-[#FF7875]"
                      >
                        {formError}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#01875F] hover:bg-[#016D4D] text-white font-semibold text-sm transition-colors cursor-pointer disabled:opacity-60 min-h-[44px]"
                      >
                        {submitting && (
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        )}
                        <span>
                          {submitting
                            ? t.reviews.submittingBtn
                            : myExistingReview
                            ? t.reviews.updateReviewBtn
                            : t.reviews.submitReviewBtn}
                        </span>
                      </button>

                      {isEditing && (
                        <button
                          type="button"
                          onClick={() => {
                            setIsEditing(false);
                            setFormError(null);
                          }}
                          className="px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-white/[0.14] text-sm font-medium text-neutral-700 dark:text-[#D4D4D4] hover:bg-neutral-50 dark:hover:bg-[#1B1B1B] transition-colors cursor-pointer"
                        >
                          {t.reviews.cancelEditBtn}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Filter & Sort Controls + Reviews Feed */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-white/[0.08]">
            {/* Star Filter Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setStarFilter('all')}
                aria-pressed={starFilter === 'all'}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  starFilter === 'all'
                    ? 'bg-[#01875F] border-[#01875F] text-white'
                    : 'bg-white dark:bg-[#141414] border-neutral-200 dark:border-white/[0.1] text-neutral-700 dark:text-[#D4D4D4] hover:border-neutral-300 dark:hover:border-white/25'
                }`}
              >
                {t.reviews.filterAll} ({stats.total})
              </button>

              {([5, 4, 3, 2, 1] as const).map((starVal) => (
                <button
                  key={starVal}
                  type="button"
                  onClick={() =>
                    setStarFilter((prev) => (prev === starVal ? 'all' : starVal))
                  }
                  aria-pressed={starFilter === starVal}
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer tabular-nums ${
                    starFilter === starVal
                      ? 'bg-[#01875F] border-[#01875F] text-white'
                      : 'bg-white dark:bg-[#141414] border-neutral-200 dark:border-white/[0.1] text-neutral-700 dark:text-[#D4D4D4] hover:border-neutral-300 dark:hover:border-white/25'
                  }`}
                >
                  <span>{starVal}</span>
                  <Star
                    className={`w-3 h-3 ${
                      starFilter === starVal
                        ? 'text-white fill-white'
                        : 'text-[#01875F] fill-[#01875F] dark:text-[#34D399] dark:fill-[#34D399]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>

            {/* Sort Selector */}
            <div className="inline-flex items-center gap-1.5 self-start sm:self-auto p-1 rounded-xl bg-white dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08]">
              {(
                [
                  { id: 'newest', label: t.reviews.sortNewest },
                  { id: 'highest', label: t.reviews.sortHighest },
                  { id: 'lowest', label: t.reviews.sortLowest },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSortOrder(opt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    sortOrder === opt.id
                      ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950'
                      : 'text-neutral-600 dark:text-[#A3A3A3] hover:text-neutral-950 dark:hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Reviews List Content */}
          {loadingReviews ? (
            <div className="rounded-2xl bg-white dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] p-10 flex flex-col items-center justify-center gap-3 text-neutral-500 dark:text-[#8E8E8E]">
              <Loader2 className="w-6 h-6 animate-spin text-[#01875F]" aria-hidden="true" />
              <p className="text-sm">{t.reviews.loadingReviews}</p>
            </div>
          ) : loadError ? (
            <div className="rounded-2xl bg-white dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] p-8 text-center space-y-4">
              <p className="text-sm text-neutral-700 dark:text-[#D4D4D4]">
                {t.reviews.loadErrorMsg}
              </p>
              <button
                type="button"
                onClick={() => void loadReviews()}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#E53935] hover:bg-[#D32F2F] text-white text-xs font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.reviews.retryBtn}</span>
              </button>
            </div>
          ) : filteredReviews.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#141414] border border-neutral-200 dark:border-white/[0.08] p-10 text-center space-y-3">
              <MessageSquare
                className="w-8 h-8 mx-auto text-neutral-300 dark:text-white/20"
                aria-hidden="true"
              />
              <p className="text-sm text-neutral-600 dark:text-[#A3A3A3]">
                {starFilter === 'all'
                  ? t.reviews.emptyAllReviews
                  : t.reviews.emptyFilteredReviews}
              </p>
              {starFilter !== 'all' && (
                <button
                  type="button"
                  onClick={() => setStarFilter('all')}
                  className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-neutral-100 hover:bg-neutral-200 dark:bg-[#1C1C1C] dark:hover:bg-[#252525] text-xs font-semibold text-neutral-800 dark:text-white cursor-pointer"
                >
                  {t.reviews.clearFilterBtn}
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredReviews.map((review) => {
                const isOwn = Boolean(user && review.id === user.uid);
                const canDelete = isOwn || isAdmin;
                const isEdited = review.updatedAtMs - review.createdAtMs > 5000;
                const initial = review.authorName.trim().charAt(0).toUpperCase() || 'P';

                return (
                  <article
                    key={review.id}
                    className={`rounded-2xl bg-white dark:bg-[#141414] border p-5 sm:p-6 space-y-3.5 transition-colors ${
                      isOwn
                        ? 'border-[#01875F]/45 dark:border-[#34D399]/35'
                        : 'border-neutral-200 dark:border-white/[0.08]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-full bg-neutral-100 dark:bg-[#1D1D1D] border border-neutral-200 dark:border-white/[0.1] flex items-center justify-center font-display font-bold text-sm text-neutral-800 dark:text-white shrink-0">
                          {initial}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="text-sm font-semibold text-neutral-950 dark:text-white truncate">
                              {review.authorName}
                            </h4>
                            {isOwn && (
                              <span className="px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-[#01875F]/20 text-[10px] font-semibold text-[#01875F] dark:text-[#34D399]">
                                {t.reviews.yourReviewBadge}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mt-0.5">
                            <StarRow rating={review.rating} sizeClass="w-3.5 h-3.5" />
                            <span className="text-xs text-neutral-500 dark:text-[#8E8E8E]">
                              {formatDate(review.updatedAtMs)}
                              {isEdited ? ` · ${t.reviews.editedLabel}` : ''}
                            </span>
                          </div>
                        </div>
                      </div>

                      {canDelete && (
                        <div className="flex items-center gap-1.5 shrink-0">
                          {isOwn && (
                            <button
                              type="button"
                              onClick={startEditingMyReview}
                              aria-label={t.reviews.editMyReviewBtn}
                              className="p-1.5 rounded-lg text-neutral-500 hover:text-[#01875F] hover:bg-neutral-100 dark:text-[#8E8E8E] dark:hover:text-[#34D399] dark:hover:bg-white/[0.06] transition-colors cursor-pointer"
                            >
                              <Edit3 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}

                          {confirmDeleteId === review.id ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                disabled={deletingId === review.id}
                                onClick={() => void handleDeleteReview(review.id)}
                                className="px-2.5 py-1 rounded-md bg-[#E53935] text-white text-[11px] font-semibold cursor-pointer"
                              >
                                {deletingId === review.id
                                  ? '...'
                                  : t.reviews.deleteReviewBtn}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-2 py-1 rounded-md border border-neutral-200 dark:border-white/[0.12] text-[11px] text-neutral-600 dark:text-[#A3A3A3] cursor-pointer"
                              >
                                ✕
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(review.id)}
                              aria-label={
                                isOwn
                                  ? t.reviews.deleteReviewBtn
                                  : t.reviews.adminDeleteBtn
                              }
                              title={
                                isOwn
                                  ? t.reviews.deleteReviewBtn
                                  : t.reviews.adminDeleteBtn
                              }
                              className="p-1.5 rounded-lg text-neutral-500 hover:text-[#E53935] hover:bg-red-50 dark:text-[#8E8E8E] dark:hover:text-[#FF7875] dark:hover:bg-[#E53935]/12 transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {review.comment && (
                      <p className="text-sm text-neutral-700 dark:text-[#D4D4D4] whitespace-pre-line break-words leading-relaxed">
                        {review.comment}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
