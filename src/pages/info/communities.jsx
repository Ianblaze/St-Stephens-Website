import React from "react";

/* ===== Community Images ===== */

// Community 1
// Community 1
import c11 from "../../assets/c11.heic";
import c12 from "../../assets/c12.heic";

// Community 2
import c21 from "../../assets/c21.jpg";
import c22 from "../../assets/c22.jpg";
import c23 from "../../assets/c23.jpg";
import c24 from "../../assets/c24.jpg";

// Community 5
import c51 from "../../assets/c51.jpeg";
import c52 from "../../assets/c52.jpeg";
import c53 from "../../assets/c53.jpeg";
import c54 from "../../assets/c54.jpeg";

// Community 7
import c71 from "../../assets/c71.jpg";
import c72 from "../../assets/c72.jpg";
import c73 from "../../assets/c73.jpg";
import c74 from "../../assets/c74.jpg";


/* ===== Data ===== */

/* ===== Data ===== */

const communities = [
  {
    name: "Community 1",
    images: [], // placeholders only
  },
  {
    name: "Community 2",
    images: [c21, c22, c23, c24],
  },
  {
    name: "Community 3",
    images: [],
  },
  {
    name: "Community 4",
    images: [],
  },
  {
    name: "Community 5",
    images: [c51, c52, c53, c54],
  },
  {
    name: "Community 6",
    images: [],
  },
  {
    name: "Community 7",
    images: [c71, c72, c73, c74],
  },
];

export default function Communities() {
  return (
    <>
      <style>{`
        .communities-page {
          padding: 64px 6%;
        }

        .communities-header {
          text-align: center;
          margin-bottom: 72px;
        }

        .communities-header h1 {
          font-size: 2.6rem;
          margin-bottom: 14px;
        }

        .communities-header p {
          max-width: 760px;
          margin: 0 auto;
          font-size: 1.1rem;
          color: #555;
          line-height: 1.7;
        }

        .community-card {
          padding: 48px;
          border-radius: 20px;
          background: #faf7f2;
          margin-bottom: 56px;
        }

        .community-title {
          font-size: 1.9rem;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .community-desc {
          max-width: 720px;
          color: #444;
          line-height: 1.65;
          font-size: 1.05rem;
          margin-bottom: 28px;
        }

        .community-images {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          place-items: center; /* ✅ centers everything */
        }

        .community-images img {
          width: 100%;
          max-width: 100%;
          height: 160px;
          object-fit: cover;
          object-position: center; /* ✅ centers image content */
          border-radius: 14px;
        }

        .img-placeholder {
          width: 100%;
          height: 160px;
          border-radius: 14px;
          background: linear-gradient(135deg, #e3e3e3, #f2f2f2);
        }

        @media (max-width: 900px) {
          .community-card {
            padding: 36px;
          }

          .community-images {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 600px) {
          .communities-page {
            padding: 48px 18px;
          }

          .community-title {
            font-size: 1.6rem;
          }

          .community-card {
            padding: 28px;
          }

          .community-images img,
          .img-placeholder {
            height: 110px;
          }
        }
      `}</style>

      <div className="communities-page">
        <div className="communities-header">
          <h1>Parish Communities</h1>
          <p>
            Our parish is divided into seven communities that foster fellowship,
            shared responsibility, and active participation in parish life.
          </p>
        </div>

        {communities.map((community) => (
          <section key={community.name} className="community-card">
            <h2 className="community-title">{community.name}</h2>

            <p className="community-desc">
              This community brings together parish members living in nearby
              areas to grow in faith, support one another, and participate in
              parish activities.
            </p>

            <div className="community-images">
              {community.images.length > 0
                ? community.images.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`${community.name} activity`}
                    />
                  ))
                : Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="img-placeholder" />
                  ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}