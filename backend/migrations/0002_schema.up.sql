-- 0002_schema.up.sql
-- Diploma Corner Platform - skema utama (amendemen draf berdasarkan ERD.md versi 3 / SRS v0.5 approved).
-- CATATAN: migrasi ini adalah draf yang diamendemen sebelum diterapkan ke database persisten mana pun;
--          bila statusnya berubah menjadi sudah-terpakai, perubahan berikutnya wajib migrasi baru.
-- Membutuhkan: ekstensi pgcrypto (gen_random_uuid) -- dibuat oleh 0001_init.

BEGIN;

-- ============================================================
-- Enum types
-- ============================================================
CREATE TYPE user_role AS ENUM ('management', 'member');
CREATE TYPE user_status AS ENUM ('pending_verification', 'active', 'suspended');
CREATE TYPE gender AS ENUM ('male', 'female');
CREATE TYPE membership_tier AS ENUM ('free', 'premium');
CREATE TYPE tier_source AS ENUM ('manual_admin', 'payment_gateway');
CREATE TYPE event_mode AS ENUM ('online', 'offline', 'hybrid');
CREATE TYPE event_status AS ENUM ('draft', 'published', 'completed', 'cancelled');
CREATE TYPE registrant_type AS ENUM ('member', 'guest');
CREATE TYPE registration_status AS ENUM ('registered', 'waiting', 'cancelled', 'attended');
CREATE TYPE progress_status AS ENUM ('not_started', 'in_progress', 'completed');
CREATE TYPE test_option AS ENUM ('a', 'b', 'c', 'd');
CREATE TYPE job_posting_type AS ENUM ('loker', 'magang');
CREATE TYPE employment_type AS ENUM ('full_time', 'part_time', 'contract', 'magang');
CREATE TYPE work_system AS ENUM ('on_site', 'remote', 'hybrid', 'flexible');
CREATE TYPE job_status AS ENUM ('draft', 'published');
CREATE TYPE article_status AS ENUM ('draft', 'published');

-- ============================================================
-- Autentikasi & Keanggotaan (FR-001 s.d. FR-005, FR-033, FR-034)
-- ============================================================
CREATE TABLE users (
    id                          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    email                       text NOT NULL UNIQUE,
    password_hash               text NOT NULL,
    role                        user_role NOT NULL,
    status                      user_status NOT NULL DEFAULT 'active',
    failed_login_count          int NOT NULL DEFAULT 0,
    locked_until                timestamptz,
    password_reset_token_hash   text,
    password_reset_expires_at   timestamptz,
    created_at                  timestamptz NOT NULL DEFAULT now(),
    updated_at                  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_users_role_status ON users (role, status);

CREATE TABLE member_profiles (
    id                  uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id             uuid NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
    full_name           text NOT NULL,
    whatsapp_number     text NOT NULL UNIQUE,
    instagram_handle    text,
    birth_place         text,
    birth_date          date,
    domicile_city       text,
    origin_address      text,
    campus              text,
    major               text,
    batch_year          int,
    registration_reason text,
    gender              gender,
    profile_photo_url   text,
    membership_tier     membership_tier NOT NULL DEFAULT 'free',
    cv_summary          text,
    created_at          timestamptz NOT NULL DEFAULT now(),
    updated_at          timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE membership_tier_history (
    id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id         uuid NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    tier              membership_tier NOT NULL,
    source            tier_source NOT NULL DEFAULT 'manual_admin',
    payment_reference text,
    changed_by        uuid REFERENCES users(id) ON DELETE SET NULL,
    starts_at         timestamptz NOT NULL DEFAULT now(),
    ends_at           timestamptz,
    created_at        timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_membership_tier_history_member ON membership_tier_history (member_id, starts_at);

-- ============================================================
-- Event (FR-006 s.d. FR-010, FR-030 s.d. FR-032)
-- ============================================================
CREATE TABLE event_categories (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name       text NOT NULL UNIQUE,
    is_active  boolean NOT NULL DEFAULT true,
    created_by uuid REFERENCES users(id),
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE events (
    id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    title             text NOT NULL,
    hashtag_prefix    text,
    hashtag_suffix    text,
    description       text,
    category_id       uuid NOT NULL REFERENCES event_categories(id),
    mode              event_mode NOT NULL,
    location_text     text,
    online_link       text,
    speaker_name      text,
    speaker_role      text,
    speaker_photo_url text,
    poster_url        text NOT NULL,
    scheduled_at      timestamptz NOT NULL,
    ends_at           timestamptz NOT NULL,
    quota_total       int NOT NULL CHECK (quota_total > 0),
    status            event_status NOT NULL DEFAULT 'draft',
    completed_at      timestamptz,
    created_by        uuid NOT NULL REFERENCES users(id),
    created_at        timestamptz NOT NULL DEFAULT now(),
    updated_at        timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT events_ends_after_start CHECK (ends_at > scheduled_at),
    CONSTRAINT events_mode_coherence CHECK (
        (mode = 'online'  AND online_link IS NOT NULL AND location_text IS NULL) OR
        (mode = 'offline' AND location_text IS NOT NULL AND online_link IS NULL) OR
        (mode = 'hybrid'  AND location_text IS NOT NULL AND online_link IS NOT NULL)
    )
);
CREATE INDEX idx_events_category ON events (category_id);
CREATE INDEX idx_events_status_schedule ON events (status, scheduled_at);

CREATE TABLE event_registrations (
    id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id         uuid NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    registrant_type  registrant_type NOT NULL,
    member_id        uuid REFERENCES member_profiles(id) ON DELETE CASCADE,
    guest_full_name  text,
    guest_whatsapp   text,
    guest_email      text,
    guest_campus     text,
    guest_major      text,
    guest_instagram  text,
    guest_batch_year int,
    guest_gender     gender,
    guest_domicile   text,
    status           registration_status NOT NULL DEFAULT 'registered',
    attended_at      timestamptz,
    attended_by      uuid REFERENCES users(id),
    cancelled_at     timestamptz,
    created_at       timestamptz NOT NULL DEFAULT now(),
    updated_at       timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT event_registrations_identity CHECK (
        (registrant_type = 'member' AND member_id IS NOT NULL)
        OR (registrant_type = 'guest'
            AND guest_full_name IS NOT NULL AND guest_whatsapp IS NOT NULL
            AND guest_email IS NOT NULL AND guest_campus IS NOT NULL
            AND guest_major IS NOT NULL AND guest_instagram IS NOT NULL
            AND guest_batch_year IS NOT NULL AND guest_gender IS NOT NULL
            AND guest_domicile IS NOT NULL)
    ),
    CONSTRAINT event_registrations_attended_fields CHECK (
        status <> 'attended' OR (attended_at IS NOT NULL AND attended_by IS NOT NULL)
    )
);
CREATE INDEX idx_event_registrations_event ON event_registrations (event_id);
CREATE INDEX idx_event_registrations_member ON event_registrations (member_id);
CREATE INDEX idx_event_registrations_queue ON event_registrations (event_id, status, created_at);
CREATE UNIQUE INDEX uq_event_registrations_member_active
    ON event_registrations (event_id, member_id)
    WHERE member_id IS NOT NULL AND status IN ('registered', 'waiting', 'attended');
CREATE UNIQUE INDEX uq_event_registrations_guest_active
    ON event_registrations (event_id, guest_whatsapp)
    WHERE registrant_type = 'guest' AND status IN ('registered', 'waiting', 'attended');

CREATE TABLE event_photos (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id    uuid NOT NULL REFERENCES events(id) ON DELETE CASCADE,
    photo_url   text NOT NULL,
    caption     text,
    uploaded_by uuid NOT NULL REFERENCES users(id),
    created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_event_photos_event ON event_photos (event_id);

-- ============================================================
-- LMS (FR-011 s.d. FR-015)
-- ============================================================
CREATE TABLE lms_modules (
    id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    title        text NOT NULL,
    description  text,
    pdf_url      text NOT NULL,
    access_tier  membership_tier NOT NULL DEFAULT 'free',
    order_index  int NOT NULL DEFAULT 0,
    created_by   uuid NOT NULL REFERENCES users(id),
    created_at   timestamptz NOT NULL DEFAULT now(),
    updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_lms_modules_tier_order ON lms_modules (access_tier, order_index);

CREATE TABLE lms_module_progress (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    module_id      uuid NOT NULL REFERENCES lms_modules(id) ON DELETE CASCADE,
    member_id      uuid NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    status         progress_status NOT NULL DEFAULT 'not_started',
    last_viewed_at timestamptz,
    created_at     timestamptz NOT NULL DEFAULT now(),
    updated_at     timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_lms_module_progress UNIQUE (module_id, member_id)
);
CREATE INDEX idx_lms_module_progress_member ON lms_module_progress (member_id);

CREATE TABLE lms_tests (
    id               uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    title            text NOT NULL,
    description      text,
    access_tier      membership_tier NOT NULL DEFAULT 'free',
    duration_minutes int NOT NULL CHECK (duration_minutes > 0),
    passing_score    numeric(5,2) NOT NULL CHECK (passing_score >= 0 AND passing_score <= 100),
    created_by       uuid NOT NULL REFERENCES users(id),
    created_at       timestamptz NOT NULL DEFAULT now(),
    updated_at       timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_lms_tests_tier ON lms_tests (access_tier);

CREATE TABLE lms_test_questions (
    id             uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    test_id        uuid NOT NULL REFERENCES lms_tests(id) ON DELETE CASCADE,
    question_text  text NOT NULL,
    option_a       text NOT NULL,
    option_b       text NOT NULL,
    option_c       text,
    option_d       text,
    correct_option test_option NOT NULL,
    order_index    int NOT NULL DEFAULT 0,
    created_at     timestamptz NOT NULL DEFAULT now(),
    updated_at     timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_lms_test_questions_test_order ON lms_test_questions (test_id, order_index);

CREATE TABLE lms_test_attempts (
    id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    test_id      uuid NOT NULL REFERENCES lms_tests(id) ON DELETE CASCADE,
    member_id    uuid NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    started_at   timestamptz NOT NULL DEFAULT now(),
    submitted_at timestamptz,
    score        numeric(5,2),
    created_at   timestamptz NOT NULL DEFAULT now(),
    updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_lms_test_attempts_member_test ON lms_test_attempts (member_id, test_id, started_at);

CREATE TABLE lms_test_answers (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    attempt_id      uuid NOT NULL REFERENCES lms_test_attempts(id) ON DELETE CASCADE,
    question_id     uuid NOT NULL REFERENCES lms_test_questions(id) ON DELETE CASCADE,
    selected_option test_option,
    created_at      timestamptz NOT NULL DEFAULT now(),
    updated_at      timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_lms_test_answers UNIQUE (attempt_id, question_id)
);

-- ============================================================
-- Template CV (FR-016 s.d. FR-018)
-- ============================================================
CREATE TABLE cv_templates (
    id                uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    name              text NOT NULL,
    layout_key        text NOT NULL UNIQUE,
    preview_image_url text,
    is_active         boolean NOT NULL DEFAULT true,
    created_by        uuid NOT NULL REFERENCES users(id),
    created_at        timestamptz NOT NULL DEFAULT now(),
    updated_at        timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE member_cvs (
    id                 uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id          uuid NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    template_id        uuid NOT NULL REFERENCES cv_templates(id),
    generated_file_url text,
    created_at         timestamptz NOT NULL DEFAULT now(),
    updated_at         timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_member_cvs_member ON member_cvs (member_id);

CREATE TABLE cv_education_entries (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id   uuid NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    institution text NOT NULL,
    degree      text,
    major       text,
    start_year  int,
    end_year    int,
    order_index int NOT NULL DEFAULT 0,
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_cv_education_member_order ON cv_education_entries (member_id, order_index);

CREATE TABLE cv_experience_entries (
    id           uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id    uuid NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    organization text NOT NULL,
    role_title   text,
    start_date   date,
    end_date     date,
    description  text,
    order_index  int NOT NULL DEFAULT 0,
    created_at   timestamptz NOT NULL DEFAULT now(),
    updated_at   timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_cv_experience_member_order ON cv_experience_entries (member_id, order_index);

CREATE TABLE cv_skills (
    id         uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    member_id  uuid NOT NULL REFERENCES member_profiles(id) ON DELETE CASCADE,
    skill_name text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT uq_cv_skills UNIQUE (member_id, skill_name)
);

-- ============================================================
-- Info Loker/Magang (FR-019 s.d. FR-021)
-- ============================================================
CREATE TABLE job_postings (
    id                        uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    title                     text NOT NULL,
    company_name              text NOT NULL,
    company_logo_url          text,
    location_text             text NOT NULL,
    description               text,
    qualification             text,
    posting_type              job_posting_type NOT NULL,
    employment_type           employment_type NOT NULL,
    work_system               work_system NOT NULL,
    salary_text               text,
    duration_text             text,
    contact_email             text,
    contact_whatsapp          text,
    external_registration_url text NOT NULL,
    application_deadline      timestamptz NOT NULL,
    status                    job_status NOT NULL DEFAULT 'draft',
    created_by                uuid NOT NULL REFERENCES users(id),
    created_at                timestamptz NOT NULL DEFAULT now(),
    updated_at                timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_job_postings_status_deadline ON job_postings (status, application_deadline);
CREATE INDEX idx_job_postings_type ON job_postings (posting_type);

-- ============================================================
-- Artikel, FAQ, Audit (FR-022 s.d. FR-029)
-- ============================================================
CREATE TABLE articles (
    id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    title           text NOT NULL,
    slug            text NOT NULL UNIQUE,
    content         text NOT NULL,
    cover_image_url text,
    status          article_status NOT NULL DEFAULT 'draft',
    published_at    timestamptz,
    author_id       uuid NOT NULL REFERENCES users(id),
    created_at      timestamptz NOT NULL DEFAULT now(),
    updated_at      timestamptz NOT NULL DEFAULT now(),
    CONSTRAINT articles_published_at_required CHECK (
        status <> 'published' OR published_at IS NOT NULL
    )
);
CREATE INDEX idx_articles_status_published ON articles (status, published_at);

CREATE TABLE faqs (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    question    text NOT NULL,
    answer      text NOT NULL,
    order_index int NOT NULL DEFAULT 0,
    created_by  uuid NOT NULL REFERENCES users(id),
    created_at  timestamptz NOT NULL DEFAULT now(),
    updated_at  timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE audit_logs (
    id          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_id    uuid REFERENCES users(id) ON DELETE SET NULL,
    action      text NOT NULL,
    entity_type text NOT NULL,
    entity_id   uuid NOT NULL,
    changes     jsonb,
    created_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX idx_audit_logs_actor ON audit_logs (actor_id);
CREATE INDEX idx_audit_logs_entity ON audit_logs (entity_type, entity_id);
CREATE INDEX idx_audit_logs_created ON audit_logs (created_at);

-- ============================================================
-- Seed awal kategori event (FR-030): created_by NULL = seed sistem
-- ============================================================
INSERT INTO event_categories (name) VALUES
    ('Seminar'),
    ('Workshop'),
    ('Olahraga')
ON CONFLICT (name) DO NOTHING;

COMMIT;
