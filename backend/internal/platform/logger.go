// Package platform holds cross-cutting infrastructure: logging, database
// connections, and clients for external services.
package platform

import (
	"log/slog"
	"os"
)

// NewLogger builds the application's structured (JSON) logger, as
// specified in the architecture spec (log/slog with request IDs).
func NewLogger(env string) *slog.Logger {
	level := slog.LevelInfo
	if env == "development" {
		level = slog.LevelDebug
	}

	handler := slog.NewJSONHandler(os.Stdout, &slog.HandlerOptions{
		Level: level,
	})

	return slog.New(handler)
}
