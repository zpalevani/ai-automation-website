from flask import Flask, jsonify, render_template

from feed import FEED_URL, fetch_release_notes


app = Flask(__name__)


@app.get("/")
def index():
    return render_template("index.html", feed_url=FEED_URL)


@app.get("/api/releases")
def releases():
    try:
        payload = fetch_release_notes()
    except Exception as exc:
        return jsonify({"error": str(exc), "items": []}), 502

    return jsonify(payload)


if __name__ == "__main__":
    app.run(debug=True)
