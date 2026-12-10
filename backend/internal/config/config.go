// Package config loads application configuration from environment
// variables, with sensible defaults for local development.
package config

import (
	"os"
	"strconv"
	"time"
)

// Config holds all runtime configuration for the API service.
type Config struct {
	// Env is the deployment environment: "development", "staging", or "production".
	Env string
	// Port is the TCP port the HTTP server listens on.
	Port string
	// DatabaseURL is the PostgreSQL connection string. Empty disables DB
	// connectivity (useful for running the service before a DB exists).
	DatabaseURL string
	// ShutdownTimeout bounds how long graceful shutdown waits for
	// in-flight requests to finish.
	ShutdownTimeout time.Duration
	// AllowedOrigins is the list of origins allowed by CORS, matching the
	// frontend's deployment URL(s).
	AllowedOrigins []string
}

// Load reads configuration from the environment, applying defaults for
// anything not set.
func Load() Config {
	return Config{
		Env:             getEnv("APP_ENV", "development"),
		Port:            getEnv("PORT", "8080"),
		DatabaseURL:     getEnv("DATABASE_URL", ""),
		ShutdownTimeout: getDurationEnv("SHUTDOWN_TIMEOUT", 10*time.Second),
		AllowedOrigins:  []string{getEnv("FRONTEND_ORIGIN", "http://localhost:3000")},
	}
}

func getEnv(key, fallback string) string {
	if v, ok := os.LookupEnv(key); ok && v != "" {
		return v
	}
	return fallback
}

func getDurationEnv(key string, fallback time.Duration) time.Duration {
	if v, ok := os.LookupEnv(key); ok && v != "" {
		if seconds, err := strconv.Atoi(v); err == nil {
			return time.Duration(seconds) * time.Second
		}
	}
	return fallback
}
