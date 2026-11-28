set -e

echo "▶ Starting Laravel on Render..."

php artisan storage:link --force 2>/dev/null || true

php artisan config:cache
php artisan route:cache
php artisan view:cache

php artisan migrate --force

echo "▶ No default users are seeded. Create an admin explicitly (e.g. php artisan db:seed or a one-off command)."

echo "▶ Starting Apache..."
apache2-foreground