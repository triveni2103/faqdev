import React, { useState } from "react";
import { useFaqContext } from "../context/FaqContext";
import styles from "./FAQ.module.css";

export default function FAQ() {
  const { faqs, loading } = useFaqContext();

  const [searchTerm, setSearchTerm] = useState("");
  const [filterRole, setFilterRole] = useState("FAQ BY ROLE");
  const [filterType, setFilterType] = useState("FAQ BY TYPE");
  const [expanded, setExpanded] = useState(null);

  if (loading) return <div className={styles.loading}>Loading FAQs...</div>;

  // Get unique filter values
  const roles = ["FAQ BY ROLE", ...new Set(faqs.map((f) => f.faq_role))];
  const types = ["FAQ BY TYPE", ...new Set(faqs.map((f) => f.faq_type))];

  // Filter + search logic
  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.faq_question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.faq_answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = filterRole === "FAQ BY ROLE" || faq.faq_role === filterRole;
    const matchesType = filterType === "FAQ BY TYPE" || faq.faq_type === filterType;
    return matchesSearch && matchesRole && matchesType;
  });

  const toggleExpand = (id) => {
    setExpanded((prev) => (prev === id ? null : id));
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Frequently Asked Questions</h1>

      {/* Filter Controls */}
      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Search questions..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />

        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className={styles.select}
        >
          {roles.map((role) => (
            <option key={role}>{role}</option>
          ))}
        </select>

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className={styles.select}
        >
          {types.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </div>

      {/* FAQ List */}
      <div className={styles.faqList}>
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq) => (
            <div
              key={faq.id}
              className={`${styles.faqItem} ${
                expanded === faq.id ? styles.active : ""
              }`}
              onClick={() => toggleExpand(faq.id)}
            >
              <div className={styles.question}>
                <span>{faq.faq_question}</span>
                <span className={styles.arrow}>
                  {expanded === faq.id ? "▲" : "▼"}
                </span>
              </div>

              {expanded === faq.id && (
                <div className={styles.answer}>
                  <p>{faq.faq_answer}</p>
                  <div className={styles.tags}>
                    <span className={styles.tag}>{faq.faq_role}</span>
                    <span className={styles.tag}>{faq.faq_type}</span>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <p className={styles.noResult}>No FAQs found.</p>
        )}
      </div>
    </div>
  );
}
