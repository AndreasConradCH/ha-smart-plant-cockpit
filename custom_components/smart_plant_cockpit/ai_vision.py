"""Google Gemini Vision AI plant identification & health diagnosis."""

from __future__ import annotations

import json
import logging
import re
from typing import Any

import aiohttp

_LOGGER = logging.getLogger(__name__)

GEMINI_MODELS = (
    "gemini-3.5-flash-lite",
    "gemini-flash-latest",
    "gemini-2.5-flash",
)
GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/models"


async def _call_gemini(
    session: aiohttp.ClientSession, api_key: str, payload: dict[str, Any]
) -> dict[str, Any]:
    """Call Gemini generateContent with automatic model fallback if a model returns 404."""
    last_err = ""
    for model in GEMINI_MODELS:
        url = f"{GEMINI_BASE}/{model}:generateContent?key={api_key}"
        async with session.post(url, json=payload, timeout=aiohttp.ClientTimeout(total=35)) as resp:
            body = await resp.text()
            if resp.status == 200:
                return json.loads(body)
            last_err = f"Gemini API ({model}) error {resp.status}: {body[:200]}"
            _LOGGER.warning("%s", last_err)
            if resp.status != 404:
                break
    raise RuntimeError(last_err)


def _extract_json(text: str) -> dict[str, Any]:
    """Extract a JSON object from a Gemini text response (handles markdown code fences)."""
    cleaned = text.strip()
    m = re.search(r"```(?:json)?\s*(\{.*?\})\s*```", cleaned, re.DOTALL)
    if m:
        cleaned = m.group(1)
    else:
        start = cleaned.find("{")
        end = cleaned.rfind("}")
        if start != -1 and end != -1 and end > start:
            cleaned = cleaned[start : end + 1]
    return json.loads(cleaned)


async def async_identify_plant(
    session: aiohttp.ClientSession,
    api_key: str,
    image_b64: str,
    mime_type: str = "image/jpeg",
    language: str = "de",
) -> dict[str, Any]:
    """Identify a houseplant from a base64 image and return structured care parameters."""
    if not api_key:
        raise ValueError("No Gemini API key configured. Add it in Integration Options.")

    lang_hint = "German" if language.startswith("de") else "English"
    prompt = (
        f"You are an expert botanist. Identify the houseplant in this photo and reply ONLY with a valid JSON object "
        f"(no extra prose). Write 'name', 'light_requirement', 'toxicity', and 'care_notes' in {lang_hint}. "
        "Use this exact JSON schema:\n"
        "{\n"
        '  "name": "Common name",\n'
        '  "botanical_name": "Scientific Latin name",\n'
        '  "category": "One of: Foliage, Cactus / Succulent, Herb, Orchid, Palm, Other",\n'
        '  "moisture_min": 20,\n'
        '  "moisture_max": 60,\n'
        '  "watering_interval_days": 10,\n'
        '  "fertilize_interval_days": 30,\n'
        '  "light_requirement": "e.g. Hell, sonnig / Halbschatten",\n'
        '  "toxicity": "e.g. Ungiftig / Leicht giftig für Katzen & Hunde",\n'
        '  "care_notes": "2-3 concise practical care tips (watering, winter rest, soil)"\n'
        "}"
    )

    payload = {
        "contents": [
            {
                "parts": [
                    {"text": prompt},
                    {"inline_data": {"mime_type": mime_type, "data": image_b64}},
                ]
            }
        ],
        "generationConfig": {"temperature": 0.2},
    }

    data = await _call_gemini(session, api_key, payload)

    candidates = data.get("candidates") or []
    if not candidates:
        raise RuntimeError("Gemini returned no candidates.")
    parts = candidates[0].get("content", {}).get("parts", [])
    text = "".join(p.get("text", "") for p in parts)
    return _extract_json(text)


async def async_diagnose_plant(
    session: aiohttp.ClientSession,
    api_key: str,
    image_b64: str,
    mime_type: str = "image/jpeg",
    plant_name: str = "",
    language: str = "de",
) -> str:
    """Run a quick visual plant health check (pests, over/underwatering, nutrient issues)."""
    if not api_key:
        raise ValueError("No Gemini API key configured. Add it in Integration Options.")

    lang_hint = "German" if language.startswith("de") else "English"
    prompt = (
        f"You are an experienced plant doctor. Inspect this photo of the plant '{plant_name or 'houseplant'}' "
        f"and give a concise, practical diagnosis in {lang_hint} (max 5 bullet points): "
        "1) Overall health impression, 2) Any visible signs of overwatering, underwatering, pests, or light/nutrient stress, "
        "3) Concrete recommended next steps."
    )

    payload = {
        "contents": [
            {
                "parts": [
                    {"text": prompt},
                    {"inline_data": {"mime_type": mime_type, "data": image_b64}},
                ]
            }
        ],
        "generationConfig": {"temperature": 0.3},
    }

    data = await _call_gemini(session, api_key, payload)

    candidates = data.get("candidates") or []
    if not candidates:
        raise RuntimeError("Gemini returned no diagnosis.")
    parts = candidates[0].get("content", {}).get("parts", [])
    return "".join(p.get("text", "") for p in parts).strip()
