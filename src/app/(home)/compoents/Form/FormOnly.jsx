
"use client";

import React, { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import axios from "axios";
import { Spinner } from "react-bootstrap";

import {
  FaCheckCircle,
  FaFacebook,
  FaLinkedinIn,
  FaYoutube,
  FaUser,
  FaMapMarkerAlt,
  FaLock,
  FaStar,
  FaGlobeAmericas,
  FaShieldAlt,
  FaAward,
  FaHome,
} from "react-icons/fa";

import { IoLogoInstagram } from "react-icons/io5";
import hybridWallMountedDemo from "@/asserts/hybrid/hybrid-wall-mounted-quartz-mobile.webp";
import styles from "./DemoForm.module.css";

const FormOnly = ({ onClose }) => {
  const fieldId = useId();
  const closeButton = onClose && (
    <button
      type="button"
      className={styles.closeBtn}
      onClick={onClose}
      aria-label="Close demo form"
    >
      &times;
    </button>
  );
  const [inputdata, setInput] = useState({
    name: "",
    number: "",
    location: "",
  });

  const [error, setError] = useState({});
  const [apiError, setApiError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loadingData, setLoadingData] = useState(false);

  // Conversion tracking
  const handleDownloadConversion = () => {
    window.reportTyentConversion?.();
  };

  // Handle input changes
  const inputHandler = (e) => {
    const { name, value } = e.target;

    const updatedValue =
      name === "number"
        ? value.replace(/\D/g, "").slice(0, 10)
        : value;

    setInput((prev) => ({
      ...prev,
      [name]: updatedValue,
    }));

    setError((prev) => ({
      ...prev,
      [name]: "",
    }));

    setApiError("");
  };

  // Form validation
  const validateForm = () => {
    const { name, number, location } = inputdata;

    const numberRegex = /^[6-9]\d{9}$/;
    const errors = {};

    if (!name.trim()) {
      errors.name = "Name is required";
    }

    if (!number || !numberRegex.test(number)) {
      errors.number = "Enter a valid 10-digit mobile number";
    }

    if (!location.trim()) {
      errors.location = "City is required";
    }

    setError(errors);

    return Object.keys(errors).length === 0;
  };

  // Form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loadingData) return;

    setApiError("");

    if (!validateForm()) return;

    setLoadingData(true);

    try {
      const payload = {
        name: inputdata.name.trim(),
        number: inputdata.number.trim(),
        location: inputdata.location.trim(),
      };

      await axios.post("/api/lead", payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      // Show success only after successful API response
      setSubmitted(true);

      // Conversion tracking
      try {
        handleDownloadConversion();
      } catch (trackingError) {
        console.error(
          "Conversion tracking failed:",
          trackingError
        );
      }
    } catch (err) {
      console.error(
        "Lead submission failed:",
        err.response?.data || err.message
      );

      setApiError(
        "Unable to book your demo. Please try again."
      );
    } finally {
      setLoadingData(false);
    }
  };

  // Success screen
  if (submitted) {
    return (
      <div className={styles.successWrap}>
        {closeButton}
        <FaCheckCircle size={60} color="#22c55e" />

        <h3 className={styles.successTitle}>
          Thank you!
        </h3>

        <p className={styles.successText}>
          We&apos;ve received your demo request.
          Our expert will contact you shortly.
        </p>

        <div className={styles.socialRow}>
          <Link
            href="https://www.facebook.com/profile.php?id=61592796100297&mibextid=wwXIfr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className={styles.socialIcon}
          >
            <FaFacebook size={22} />
          </Link>

          <Link
            href="https://www.instagram.com/tyent.india"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className={styles.socialIcon}
          >
            <IoLogoInstagram size={22} />
          </Link>

          <Link
            href="https://www.linkedin.com/company/tyent-india1/posts/?feedView=all"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className={styles.socialIcon}
          >
            <FaLinkedinIn size={22} />
          </Link>

          <Link
            href="https://youtube.com/@tyentindiaofficial?si=0MoE09BzeY3eBesr"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            className={styles.socialIcon}
          >
            <FaYoutube size={22} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={onClose ? `${styles.demoForm} ${styles.popup}` : styles.demoForm}>
      {closeButton}

      {onClose ? (
        <div className={styles.campaign}>
          <Image
            src={hybridWallMountedDemo}
            alt="Tyent Hybrid mounted on a white quartz wall with gold veining above black cabinetry"
            sizes="140px"
            className={styles.campaignProduct}
          />
          <div className={styles.campaignCopy}>
            <span className={styles.campaignBadge}>
              Free home demo
            </span>
            <h2 className={styles.campaignTitle}>
              Best Selling<br />
              <span>Water Ionizer</span> in USA
            </h2>
            <div className={styles.campaignDetails}>
              <p className={styles.campaignDescription}>
                <FaGlobeAmericas aria-hidden="true" />
                <span>USFDA, KFDA, GMP &amp; <strong>ISO 13485</strong> certified</span>
              </p>
              <p className={styles.campaignDescription}>
                <FaHome aria-hidden="true" />
                <span>Experience Tyent with a <strong>live demo</strong> at your doorstep.</span>
              </p>
            </div>

            {/* Badge */}
            <span className={styles.demoBadge}>FREE HOME DEMO</span>

            {/* Title */}
            <h3 className={styles.headerTitle}>
              Experience <span className={styles.highlight}>Tyent water</span> in your own kitchen
            </h3>
            <p className={styles.headerSub}>A Tyent expert will show you all 7 water types, at no cost.</p>
          </div>
          <div className={styles.headerImg}>
            <Image
              src="/explore/nmp5-collection.webp"
              alt="Tyent NMP-7"
              width={120}
              height={150}
              className={styles.productImg}
            />
          </div>
        </div>
      ) : (
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <div className={styles.headerText}>
              {/* Brand */}
              <div className={styles.brandRow}>
                <span className={styles.brandName}>
                  TYENT
                </span>

                <span className={styles.brandSub}>
                  WATER IONIZER
                </span>
              </div>

              {/* Badge */}
              <span className={styles.demoBadge}>
                FREE HOME DEMO
              </span>

              {/* Title */}
              <h3 className={styles.headerTitle}>
                Experience{" "}
                <span className={styles.highlight}>
                  Tyent water
                </span>{" "}
                in your own kitchen
              </h3>

              <p className={styles.headerSub}>
                A Tyent expert will show you all 7 water
                types, at no cost.
              </p>
            </div>

            <div className={styles.headerImg}>
              <Image
                src="/explore/nmp5-collection.webp"
                alt="Tyent NMP Water Ionizer"
                width={120}
                height={150}
                className={styles.productImg}
              />
            </div>
          </div>
        </div>
      )}

      {/* Form */}
      <div className={styles.formBody}>
        <form onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <label
            htmlFor={`${fieldId}-name`}
            className={styles.fieldLabel}
          >
            FULL NAME{" "}
            <span className={styles.req}>*</span>
          </label>

          <div
            className={`${styles.inputGroup} ${
              error.name ? styles.inputGroupError : ""
            }`}
          >
            <FaUser className={styles.inputIcon} />

            <input
              id={`${fieldId}-name`}
              type="text"
              name="name"
              placeholder="Your name"
              autoComplete="name"
              value={inputdata.name}
              onChange={inputHandler}
              disabled={loadingData}
              aria-required="true"
              aria-invalid={!!error.name}
              className={styles.input}
            />
          </div>

          {error.name && (
            <span className={styles.errorText}>
              {error.name}
            </span>
          )}

          {/* Mobile Number */}
          <label
            htmlFor={`${fieldId}-number`}
            className={styles.fieldLabel}
          >
            MOBILE NUMBER{" "}
            <span className={styles.req}>*</span>
          </label>

          <div
            className={`${styles.inputGroup} ${
              error.number ? styles.inputGroupError : ""
            }`}
          >
            <div className={styles.phonePrefix}>
              <Image
                src="/india-flag.svg"
                alt="IN"
                width={18}
                height={13}
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />

              <span className={styles.prefixText}>
                +91
              </span>
            </div>

            <div className={styles.phoneDivider} />

            <input
              id={`${fieldId}-number`}
              type="tel"
              name="number"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10-digit mobile number"
              value={inputdata.number}
              onChange={inputHandler}
              maxLength={10}
              disabled={loadingData}
              aria-required="true"
              aria-invalid={!!error.number}
              className={styles.input}
            />
          </div>

          {error.number && (
            <span className={styles.errorText}>
              {error.number}
            </span>
          )}

          {/* City */}
          <label
            htmlFor={`${fieldId}-location`}
            className={styles.fieldLabel}
          >
            CITY{" "}
            <span className={styles.req}>*</span>
          </label>

          <div
            className={`${styles.inputGroup} ${
              error.location
                ? styles.inputGroupError
                : ""
            }`}
          >
            <FaMapMarkerAlt
              className={styles.inputIcon}
            />

            <input
              id={`${fieldId}-location`}
              type="text"
              name="location"
              placeholder="e.g. Hyderabad"
              autoComplete="address-level2"
              value={inputdata.location}
              onChange={inputHandler}
              disabled={loadingData}
              aria-required="true"
              aria-invalid={!!error.location}
              className={styles.input}
            />
          </div>

          {error.location && (
            <span className={styles.errorText}>
              {error.location}
            </span>
          )}

          {/* Consent */}
          <p className={styles.consent}>
            By submitting, you agree that Tyent India
            (Medilight Private Limited) may contact you
            about your demo.
          </p>

          {/* API Error */}
          {apiError && (
            <p
              className={styles.errorText}
              role="alert"
            >
              {apiError}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className={styles.submitBtn}
            disabled={loadingData}
            aria-busy={loadingData}
          >
            {loadingData ? (
              <>
                <Spinner size="sm" />
                &nbsp;&nbsp;Booking...
              </>
            ) : (
              <>{onClose ? "Book Your Free Home Demo" : "Book my free demo"} &rarr;</>
            )}
          </button>
        </form>

        {/* Privacy Note */}
        <p className={styles.privacyNote}>
          <FaLock
            size={11}
            className={styles.lockIcon}
          />

          Your number is safe with us. We never share
          personal data.
        </p>

        {/* Divider */}
        <div className={styles.divider} />

        {/* Trust Badges */}
        <div className={styles.trustRow}>
          <div className={styles.trustBadge}>
            <FaGlobeAmericas
              size={18}
              className={styles.trustIcon}
            />

            <span className={styles.trustTitle}>
              {onClose ? "123+ Countries" : "123+ countries"}
            </span>

            <span className={styles.trustSub}>
              Trusted worldwide
            </span>
          </div>

          <div className={styles.trustBadge}>
            <FaShieldAlt
              size={18}
              className={styles.trustIcon}
            />

            <span className={styles.trustTitle}>
              NSF &middot; EPA &middot; ANSI
            </span>

            <span className={styles.trustSub}>
              Certified .01 micron filters
            </span>
          </div>

          <div className={styles.trustBadge}>
            <FaAward
              size={18}
              className={styles.trustIcon}
            />

            <span className={styles.trustTitle}>
              {onClose ? "3 + 15 Years" : "3 + 15 years"}
            </span>

            <span className={styles.trustSub}>
              Ionizer &amp; plate warranty
            </span>
          </div>
        </div>

        {/* Google Rating */}
        <div className={styles.ratingRow}>
          <div className={styles.stars}>
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                size={12}
                color="#f5a623"
              />
            ))}
          </div>

          <span className={styles.ratingText}>
            <strong>4.9/5</strong> from {onClose ? <strong className={styles.reviewCount}>865</strong> : "150"} Google reviews
          </span>
        </div>
      </div>
    </div>
  );
};

export default FormOnly;
