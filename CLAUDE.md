# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Project Name:** Stellar Tech Corporation Operations Hub
**Organization:** Stellar Tech Corporation (STC)

This is a web application with a frontend and backend designed to retrieve data from the UEX Corp API and optionally forward processed results to Discord webhooks for use by the Stellar Tech Corporation Star Citizen organization.

The application serves as an internal and operational data hub, providing real-time and on-demand economic, trading, and logistics data relevant to Star Citizen gameplay.

**UEX API Documentation:** https://uexcorp.space/api/documentation/

---

## High-Level Architecture

### Frontend

Web-based UI for STC members and admins.

**Responsibilities:**
- Displaying UEX API data in a clean, readable format
- Allowing configuration of API queries
- Managing Discord webhook settings (enable/disable, destination, formatting)
- Showing request status, errors, and logs (non-sensitive)

### Backend

Acts as the sole interface to the UEX API.

**Responsibilities:**
- Making GET requests to the UEX API
- Normalizing and validating API responses
- Caching results when appropriate
- Forwarding formatted data to Discord webhooks (if enabled)
- Handling rate limiting and error recovery
- Protecting API keys, webhook URLs, and secrets

> **Important:** The frontend must never directly call the UEX API.

---

## Core Functional Requirements

### UEX API Integration

- Only GET requests are used
- Requests must conform strictly to the UEX API documentation
- Support configurable endpoints (e.g., commodities, routes, prices, locations)
- Gracefully handle:
  - Rate limits
  - API downtime
  - Partial or malformed responses

### Discord Webhook Integration

- Optional per query or per feature
- Support:
  - Enable/disable toggle
  - Custom message formatting
  - Embed-based messages where applicable
- Ensure:
  - Webhook URLs are stored securely
  - Failures do not block API data retrieval
  - Retry logic is bounded and safe

### Data Handling

- Validate all external API data before use
- Never trust external input blindly
- Normalize responses into internal DTOs/models
- Log errors without exposing sensitive data

---

## Non-Functional Requirements

### Security

- API keys and webhook URLs must never be exposed to the frontend
- Use environment variables or secure secret storage
- Sanitize all user-provided input
- Apply basic abuse prevention (rate limiting, input validation)

### Performance

- Use caching for frequently requested UEX data when possible
- Avoid redundant API calls
- Ensure Discord webhook posting is asynchronous

### Maintainability

- Code should be modular and well-documented
- Clear separation between:
  - API clients
  - Business logic
  - Webhook delivery
  - UI logic
- Avoid tight coupling between frontend and backend

---

## Coding Guidelines

- Prefer clarity over cleverness
- Use descriptive naming (no abbreviations unless obvious)
- Handle errors explicitly
- Avoid hardcoding URLs, keys, or IDs
- Follow consistent formatting and linting rules

---

## AI Assistant Instructions

When generating or modifying code for this project:

- Do not invent undocumented UEX API endpoints
- Always reference the official UEX API documentation
- Ask for clarification if a requested feature is ambiguous
- Prefer extensible solutions over one-off implementations
- Assume this project may scale to support multiple orgs in the future, even if currently scoped to STC

---

## Out of Scope

- Authentication tied to real Star Citizen accounts
- Writing data back to the UEX API
- Discord bots (webhooks only)
- Mobile-native applications

---

## Project Identity

This project represents Stellar Tech Corporation (STC) and should reflect:

- Professional tone
- Clean UI/UX
- Reliability and operational usefulness
- Star Citizen–themed but not gimmicky design
