# BigQuery Release Notes Social Post Generator

This is a small Flask app for the Antigravity CLI hands-on lab. It fetches the BigQuery release notes feed, shows recent updates, and helps draft a short social post for a selected item.

## Features

- Fetches the BigQuery release notes feed
- Displays release note title, date, summary, and source link
- Refreshes the feed from the browser
- Builds a short post from any release note
- Copies the draft post to the clipboard
- Opens a prefilled X/Twitter compose URL
- Exports the visible notes as CSV
- Supports light and dark mode

## Project Structure

```text
bq-release-notes/
  app.py
  feed.py
  requirements.txt
  static/
    app.js
    styles.css
  templates/
    index.html
  tests/
    test_feed.py
```

## Local Setup

Create and activate a virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```powershell
pip install -r requirements.txt
```

Start the app:

```powershell
flask --app app run --debug
```

Open `http://127.0.0.1:5000`.

## Run The Parser Test

```powershell
python -m unittest discover -s tests
```

## Notes

The feed is read from:

```text
https://docs.cloud.google.com/feeds/bigquery-release-notes.xml
```

If the feed is temporarily unavailable, the app returns an error message from `/api/releases` and keeps the page ready for another refresh.
