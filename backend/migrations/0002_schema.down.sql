-- 0002_schema.down.sql
-- Diploma Corner Platform - rollback skema utama (amendemen draf sesuai ERD.md versi 3).

BEGIN;

DROP TABLE IF EXISTS audit_logs CASCADE;
DROP TABLE IF EXISTS faqs CASCADE;
DROP TABLE IF EXISTS articles CASCADE;
DROP TABLE IF EXISTS job_postings CASCADE;
DROP TABLE IF EXISTS cv_skills CASCADE;
DROP TABLE IF EXISTS cv_experience_entries CASCADE;
DROP TABLE IF EXISTS cv_education_entries CASCADE;
DROP TABLE IF EXISTS member_cvs CASCADE;
DROP TABLE IF EXISTS cv_templates CASCADE;
DROP TABLE IF EXISTS lms_test_answers CASCADE;
DROP TABLE IF EXISTS lms_test_attempts CASCADE;
DROP TABLE IF EXISTS lms_test_questions CASCADE;
DROP TABLE IF EXISTS lms_tests CASCADE;
DROP TABLE IF EXISTS lms_module_progress CASCADE;
DROP TABLE IF EXISTS lms_modules CASCADE;
DROP TABLE IF EXISTS event_photos CASCADE;
DROP TABLE IF EXISTS event_registrations CASCADE;
DROP TABLE IF EXISTS events CASCADE;
DROP TABLE IF EXISTS event_categories CASCADE;
DROP TABLE IF EXISTS membership_tier_history CASCADE;
DROP TABLE IF EXISTS member_profiles CASCADE;
DROP TABLE IF EXISTS users CASCADE;

DROP TYPE IF EXISTS article_status CASCADE;
DROP TYPE IF EXISTS job_status CASCADE;
DROP TYPE IF EXISTS work_system CASCADE;
DROP TYPE IF EXISTS employment_type CASCADE;
DROP TYPE IF EXISTS job_posting_type CASCADE;
DROP TYPE IF EXISTS test_option CASCADE;
DROP TYPE IF EXISTS progress_status CASCADE;
DROP TYPE IF EXISTS registration_status CASCADE;
DROP TYPE IF EXISTS registrant_type CASCADE;
DROP TYPE IF EXISTS event_status CASCADE;
DROP TYPE IF EXISTS event_mode CASCADE;
DROP TYPE IF EXISTS tier_source CASCADE;
DROP TYPE IF EXISTS membership_tier CASCADE;
DROP TYPE IF EXISTS gender CASCADE;
DROP TYPE IF EXISTS user_status CASCADE;
DROP TYPE IF EXISTS user_role CASCADE;

-- CATATAN: ekstensi pgcrypto sengaja tidak di-drop di sini (milik 0001_init,
-- dan dapat dipakai ekstensi/migrasi lain).

COMMIT;
