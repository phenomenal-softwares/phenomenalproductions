import { useEffect } from "react";
import { FaGithub } from "react-icons/fa";
import styles from "./DeveloperInfo.module.css";

const developerFields = [
  ["mode", "Mode"],
  ["targetPlatforms", "Target Platforms"],
  ["languages", "Language"],
  ["framework", "Framework/Libraries/Storage"],
  ["styling", "Styling"],
  ["animation", "Animations"],
  ["icons", "Icons"],
  ["hosting", "Hosting (Web)"],
  ["status", "Status"],
  ["initialRelease", "Initial Release"],
];

function formatValue(value) {
  if (Array.isArray(value)) return value.join(", ");
  if (typeof value === "string" || typeof value === "number") return value;
  return null;
}

function DeveloperInfo({ product, onReady }) {
  const developerInfo = product.developerInfo ?? {};
  const hasReadMe = typeof product.readMe === "string" && product.readMe.trim();
  const readMeUrl = hasReadMe
    ? product.readMe.trim()
    : "https://github.com/phenomenal-softwares/";

  useEffect(() => {
    onReady?.();
  }, [onReady]);

  return (
    <section className={styles.devSection}>
      <h2 className={styles.title}>Developer Information</h2>

      {developerInfo.description && (
        <p className={styles.intro}>{developerInfo.description}</p>
      )}

      <ul className={styles.techList}>
        {developerFields.map(([field, label]) => {
          const value = formatValue(developerInfo[field]);
          return value === null ? null : (
            <li key={field}>
              <strong>{label}:</strong> {value}
            </li>
          );
        })}
      </ul>

      <div className={styles.codeBlock}>
        <code>
          {`© Phenomenal Softwares Nig. Ltd. All rights reserved.
This software, including its source code, assets,
and design elements, is proprietary and confidential.

Unauthorized copying, reuse, redistribution, modification,
or commercial exploitation of any part of this project
is strictly prohibited without prior written permission
from Phenomenal Softwares Nig. Ltd.

For inquiries, partnerships, or licensing requests:
info@phenomenalproductions.com.ng`}
        </code>
      </div>

      <a
        href={readMeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.githubLink}
      >
        <span>View README</span>
        <FaGithub aria-hidden="true" />
      </a>
    </section>
  );
}

export default DeveloperInfo;
