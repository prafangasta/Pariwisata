from flask import Flask, request, jsonify, render_template
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from math import radians, cos, sin, asin, sqrt
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

app = Flask(
    __name__,
    static_folder="assets",
    template_folder=""
)

CSV_PATH = os.path.join(BASE_DIR, "raw_data.csv")
df = pd.read_csv(CSV_PATH)

required_cols = [
    "nama",
    "type",
    "description",
    "latitude",
    "longitude",
    "vote_average",
    "htm_weekday"
]

for col in required_cols:
    if col not in df.columns:
        df[col] = ""

df["content"] = (
    df["nama"].fillna("") + " " +
    df["type"].fillna("") + " " +
    df["description"].fillna("")
).str.lower()

tfidf = TfidfVectorizer(stop_words="english")
tfidf_matrix = tfidf.fit_transform(df["content"])

def haversine(lat1, lon1, lat2, lon2):
    lat1, lon1, lat2, lon2 = map(radians, [lat1, lon1, lat2, lon2])
    dlat = lat2 - lat1
    dlon = lon2 - lon1
    a = sin(dlat / 2) ** 2 + cos(lat1) * cos(lat2) * sin(dlon / 2) ** 2
    c = 2 * asin(sqrt(a))
    return 6371 * c

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/recommend", methods=["POST"])
def recommend():
    payload = request.get_json(force=True)

    query = payload.get("query", "").lower()
    user_lat = float(payload.get("lat", -7.797068))
    user_lon = float(payload.get("lon", 110.370529))

    query_vec = tfidf.transform([query])
    df["similarity"] = cosine_similarity(query_vec, tfidf_matrix)[0]

    df["distance_km"] = df.apply(
        lambda x: haversine(
            user_lat,
            user_lon,
            float(x["latitude"]),
            float(x["longitude"])
        ),
        axis=1
    )
    df["distance_score"] = 1 / (1 + df["distance_km"])

    df["vote_average"] = pd.to_numeric(df["vote_average"], errors="coerce").fillna(0)
    df["rating_score"] = df["vote_average"] / 5

    df["htm_weekday"] = pd.to_numeric(df["htm_weekday"], errors="coerce")
    df["price"] = df["htm_weekday"].fillna(df["htm_weekday"].median())
    df["price_score"] = 1 - (df["price"] / df["price"].max())

    df["final_score"] = (
        0.6 * df["similarity"] +
        0.2 * df["distance_score"] +
        0.1 * df["rating_score"] +
        0.1 * df["price_score"]
    )

    result = df.sort_values("final_score", ascending=False).head(10)

    return jsonify(
        result[[
            "nama",
            "type",
            "distance_km",
            "vote_average",
            "price",
            "final_score"
        ]].to_dict(orient="records")
    )

if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )
