#!/bin/bash
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:$PATH"
cd /Users/majidalhabsi/fdn-website/fdn-website
mkdir -p .visual-review/screenshots

capture() {
  local name="$1"
  local path="$2"
  echo "Capturing $name..."
  npx -y playwright@1.61.1 screenshot "http://localhost:3010${path}" ".visual-review/screenshots/${name}-full.png" \
    --full-page --viewport-size=1440,900 --wait-for-timeout=2000
}

capture home "/en"
capture about "/en/about"
capture company "/en/company"
capture mission "/en/mission"
capture vision "/en/vision"
capture values "/en/values"
capture history "/en/history"
capture chairman "/en/chairman-message"
capture leadership "/en/leadership"
capture services "/en/services"
capture industries "/en/industries"
capture projects "/en/projects"
capture partners "/en/partners"
capture offices "/en/offices"
capture careers "/en/careers"
capture news "/en/news"
capture media "/en/media"
capture insights "/en/insights"
capture publications "/en/publications"
capture press "/en/press"
capture events "/en/events"
capture contact "/en/contact"
capture investors "/en/investors"
capture certifications "/en/certifications"
capture faq "/en/faq"
capture consultation "/en/request-consultation"
capture proposal "/en/request-proposal"
capture privacy "/en/privacy"
capture terms "/en/terms"

echo "All screenshots captured."
