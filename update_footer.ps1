$find = '(?s)<a href="([^"]*index\.html)" class="footer-logo">.*?</a>'
$replace = '<a href="$1" class="footer-logo">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="32" height="32" style="vertical-align: middle;">
                            <defs>
                                <linearGradient id="leafGradientFtr" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" style="stop-color:#2e7d32;stop-opacity:1" />
                                    <stop offset="100%" style="stop-color:#1b5e20;stop-opacity:1" />
                                </linearGradient>
                            </defs>
                            <circle cx="50" cy="50" r="45" fill="#f1f8e9" />
                            <path d="M40 70 V30 H60 C70 30 75 40 70 50 C65 60 55 55 50 55 C45 55 40 60 40 70" stroke="#2e7d32" stroke-width="8" fill="none" stroke-linecap="round" />
                            <path d="M50 30 Q70 10 90 30 Q70 50 50 30" fill="url(#leafGradientFtr)" />
                            <path d="M50 30 Q30 10 10 30 Q30 50 50 30" fill="url(#leafGradientFtr)" opacity="0.6" />
                        </svg>
                        <span>Plantora</span>
                    </a>'

Get-ChildItem -Path "c:\Users\tejes\Desktop\Urban Gardening & Hydroponics Store" -Filter "*.html" -Recurse | ForEach-Object {
    $content = Get-Content $_.FullName -Raw
    $content = [System.Text.RegularExpressions.Regex]::Replace($content, $find, $replace)
    Set-Content -Path $_.FullName -Value $content -NoNewline
}
