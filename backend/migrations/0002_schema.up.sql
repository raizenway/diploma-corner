-- Proposed schema per Requirement/Entity Relationship Diagram - Draf.md.
-- DRAFT: pending stakeholder review: adjust after the ERD is confirmed.

CREATE TYPE user_role AS ENUM ('management', 'member');
CREATE TYPE user_status AS ENUM ('pending_verification', 'active', 'suspended');
CREATE TYPE membership_tier AS ENUM ('free', 'premium');
CREATE TYPE tier_source AS ENUM ('manual_admin', 'payment_gateway');
CREATE TYPE gender_type AS ENUM ('male', 'female');
CREATE TYPE event_category AS ENUM ('seminar', 'workshop', 'olahraga');
CREATE TYPE event_mode AS ENUM ('online', 'offline');
CREATE TYPE event_status AS ENUM ('draft', 'published', 'completed', 'cancelled');
CREATE TYPE registrant_type AS ENUM ('member', 'guest');
CREATE TYPE registration_status AS ENUM ('registered', 'cancelled');
CREATE TYPE module_progress_status AS ENUM ('not_started', 'in_progress', 'completed');
CREATE TYPE test_option AS ENUM ('a', 'b', 'c', 'd');
CREATE TYPE job_posting_type AS ENUM ('loker', 'magang');
CREATE TYPE content_status AS ENUM ('draft', 'published');
CREATE TYPE testimonial_status AS ENUM ('pending', 'approved', 'rejected');

-- 3.1 Autentikasi & Keanggotaan

CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    role user_role NOT NULL,
    status user_status NOT NULL DEFAULT 'pending_verification',
    failed_login_count INT NOT NULL DEFAULT 0,
    locked_until TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE member_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL,
    whatsapp_number TEXT NOT NULL UNIQUE,
    whatsapp_verified_at TIMESTAMPTZ,
    wa_otp_code TEXT,
    wa_otp_expires_at TIMESTAMPTZ,
    instagram_handle TEXT,
    birth_place TEXT,
    birth_date DATE,
    domicile_city TEXT,
    origin_address TEXT,
    campus TEXT,
    major TEXT,
    batch_year INT,
    registration_reason TEXT,
    gender gender_type,
    membership_tier membership_tier NOT NULL DEFAULT 'free',
    cv_summary TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE membership_tier_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id UUID NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    tier membership_tier NOT NULL,
    source tier_source NOT NULL DEFAULT 'manual_admin',
    payment_reference TEXT,
    changed_by UUID REFERENCES users(id),
    starts_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    ends_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3.2 Event

CREATE TABLE events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    hashtag_prefix TEXT,
    hashtag_suffix TEXT,
    description TEXT,
    category event_category NOT NULL,
    mode event_mode NOT NULL,
    location_text TEXT,
    online_link TEXT,
    speaker_name TEXT,
    speaker_role TEXT,
    scheduled_at TIMESTAMPTZ NOT NULL,
    quota_total INT NOT NULL CHECK (quota_total > 0),
    status event_status NOT NULL DEFAULT 'draft',
    completed_at TIMESTAMPTZ,
    created_by UUID NOT NULL REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE event_registrations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    registrant_type registrant_type NOT NULL,
    member_id UUID REFERENCES member_profiles(id),
    guest_full_name TEXT,
    guest_whatsapp TEXT,
    guest_email TEXT,
    guest_campus TEXT,
    guest_major TEXT,
    guest_instagram TEXT,
    guest_batch_year INT,
    guest_gender gender_type,
    guest_domicile TEXT,
    status registration_status NOT NULL DEFAULT 'registered',
    cancelled_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    CONSTRAINT registrant_identity_chk CHECK (
        (registrant_type = 'member' AND member_id IS NOT NULL)
        OR (registrant_type = 'guest' AND guest_full_name IS NOT NULL AND guest_whatsapp IS NOT NULL)
    )
);

CREATE TABLE event_photos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    photo_url TEXT NOT NULL,
    caption TEXT,
    uploaded_by UUID NOT NULL REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3.3 LMS: modul pembelajaran & tes persiapan kerja

CREATE TABLE lms_modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    content TEXT,
    access_tier membership_tier NOT NULL DEFAULT 'free',
    order_index INT NOT NULL DEFAULT 0,
    created_by UUID NOT NULL REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE lms_module_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    module_id UUID NOT NULL REFERENCES lms_modules(id) ON DELETE CASCADE,
    member_id UUID NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    status module_progress_status NOT NULL DEFAULT 'not_started',
    last_viewed_at TIMESTAMPTZ,
    UNIQUE (module_id, member_id)
);

CREATE TABLE lms_tests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    access_tier membership_tier NOT NULL DEFAULT 'free',
    created_by UUID NOT NULL REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE lms_test_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    test_id UUID NOT NULL REFERENCES lms_tests(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    option_a TEXT NOT NULL,
    option_b TEXT NOT NULL,
    option_c TEXT,
    option_d TEXT,
    correct_option test_option NOT NULL,
    order_index INT NOT NULL DEFAULT 0
);

CREATE TABLE lms_test_attempts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    test_id UUID NOT NULL REFERENCES lms_tests(id) ON DELETE CASCADE,
    member_id UUID NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    started_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    submitted_at TIMESTAMPTZ,
    score NUMERIC(5, 2)
);

CREATE TABLE lms_test_answers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    attempt_id UUID NOT NULL REFERENCES lms_test_attempts(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES lms_test_questions(id) ON DELETE CASCADE,
    selected_option test_option,
    UNIQUE (attempt_id, question_id)
);

-- 3.4 Template CV

CREATE TABLE cv_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    preview_image_url TEXT,
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_by UUID NOT NULL REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE member_cvs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id UUID NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    template_id UUID NOT NULL REFERENCES cv_templates(id),
    generated_file_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE cv_education_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id UUID NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    institution TEXT NOT NULL,
    degree TEXT,
    major TEXT,
    start_year INT,
    end_year INT,
    order_index INT NOT NULL DEFAULT 0
);

CREATE TABLE cv_experience_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id UUID NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    organization TEXT NOT NULL,
    role_title TEXT,
    start_date DATE,
    end_date DATE,
    description TEXT,
    order_index INT NOT NULL DEFAULT 0
);

CREATE TABLE cv_skills (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id UUID NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    skill_name TEXT NOT NULL,
    UNIQUE (member_id, skill_name)
);

-- 3.5 Info Loker/Magang

CREATE TABLE job_postings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    qualification TEXT,
    posting_type job_posting_type NOT NULL,
    target_major TEXT,
    external_registration_url TEXT NOT NULL,
    application_deadline TIMESTAMPTZ NOT NULL,
    created_by UUID NOT NULL REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3.6 Artikel, Testimoni, FAQ, Dashboard, Audit

CREATE TABLE articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    content TEXT NOT NULL,
    cover_image_url TEXT,
    status content_status NOT NULL DEFAULT 'draft',
    published_at TIMESTAMPTZ,
    author_id UUID NOT NULL REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE testimonials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id UUID NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    content TEXT NOT NULL,
    status testimonial_status NOT NULL DEFAULT 'pending',
    reviewed_by UUID REFERENCES users(id),
    reviewed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    order_index INT NOT NULL DEFAULT 0,
    created_by UUID NOT NULL REFERENCES users(id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE dashboard_stats (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    label TEXT NOT NULL,
    value TEXT NOT NULL,
    suffix TEXT,
    order_index INT NOT NULL DEFAULT 0,
    updated_by UUID NOT NULL REFERENCES users(id),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_id UUID NOT NULL REFERENCES users(id),
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id UUID NOT NULL,
    changes JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for common lookups

CREATE INDEX idx_event_registrations_event_id ON event_registrations(event_id);
CREATE INDEX idx_event_registrations_member_id ON event_registrations(member_id);
CREATE INDEX idx_lms_module_progress_member_id ON lms_module_progress(member_id);
CREATE INDEX idx_lms_test_attempts_member_id ON lms_test_attempts(member_id);
CREATE INDEX idx_member_cvs_member_id ON member_cvs(member_id);
CREATE INDEX idx_cv_education_entries_member_id ON cv_education_entries(member_id);
CREATE INDEX idx_cv_experience_entries_member_id ON cv_experience_entries(member_id);
CREATE INDEX idx_cv_skills_member_id ON cv_skills(member_id);
CREATE INDEX idx_job_postings_deadline ON job_postings(application_deadline);
CREATE INDEX idx_articles_status_published_at ON articles(status, published_at DESC);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
