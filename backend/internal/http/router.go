package http

import (
	"log/slog"
	"net/http"

	"github.com/jackc/pgx/v5/pgxpool"
)

// NewRouter builds the application's HTTP routes and middleware chain.
// Handlers stay thin: business logic belongs in each domain module's
// service, data access in its repository (architecture spec, section 6.2).
func NewRouter(logger *slog.Logger, db *pgxpool.Pool, allowedOrigins []string) http.Handler {
	mux := http.NewServeMux()

	health := &HealthHandlers{DB: db}
	mux.HandleFunc("GET /healthz", health.Healthz)
	mux.HandleFunc("GET /readyz", health.Readyz)

	// Domain modules are mounted here as they are built, e.g.:
	// mux.Handle("/api/v1/events/", eventsModule.Routes())

	var handler http.Handler = mux
	handler = WithCORS(allowedOrigins)(handler)
	handler = WithLogging(logger)(handler)
	handler = WithRequestID(handler)

	return handler
}
