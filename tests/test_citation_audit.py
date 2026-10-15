"""Offline checks for the audit's measurement and credential boundaries."""
import importlib.util
import tempfile
import unittest
from unittest.mock import patch
import io
from pathlib import Path

spec = importlib.util.spec_from_file_location("audit", Path(__file__).parents[1] / "scripts/citation_audit.py")
audit = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)


class AuditTests(unittest.TestCase):
    def test_independent_same_day_runs_do_not_overwrite_raw_responses(self):
        baseline = Path("results/2026-10-14.csv")
        repeat = Path("results/2026-10-14-repeat-2.csv")
        self.assertEqual(audit.raw_response_path(baseline, "openai", "1"),
                         Path("results/raw/2026-10-14/openai-1.json"))
        self.assertEqual(audit.raw_response_path(repeat, "openai", "1"),
                         Path("results/raw/2026-10-14-repeat-2/openai-1.json"))
        self.assertNotEqual(audit.raw_response_path(baseline, "openai", "1"),
                            audit.raw_response_path(repeat, "openai", "1"))

    def test_editorial_reviews_cannot_change_a_different_answer(self):
        row = {"engine": "openai", "question_id": "1", "answer": "Try Canva.",
               "competitors": '["Canva"]', "competitor_evidence": '[{"name":"Canva","evidence":"Canva"}]'}
        review = {"engine": "openai", "question_id": "1", "answer_sha256": "wrong-hash",
                  "exclude": ["Canva"], "reason": "A review of a different answer."}
        self.assertEqual(audit.apply_review(row.copy(), [review])["competitors"], '["Canva"]')
        review["answer_sha256"] = audit.hashlib.sha256(row["answer"].encode()).hexdigest()
        self.assertEqual(audit.apply_review(row.copy(), [review])["competitors"], '[]')

    def test_openai_null_error_is_a_successful_response(self):
        with patch.object(audit.urllib.request, "urlopen", return_value=io.BytesIO(b'{"error": null, "status": "completed"}')):
            result = audit.request_json("https://api.openai.com/v1/responses", "example-key", {}, {"openai": "example-key"})
        self.assertEqual(result["status"], "completed")

    def test_native_citations_exclude_uncited_search_results(self):
        data = {"status": "completed", "output": [
            {"type": "web_search_call", "status": "completed", "action": {
                "sources": [{"url": "https://uncited.example/"}]}},
            {"type": "message", "content": [{"type": "output_text", "text": "Try Astria.",
                "annotations": [{"type": "url_citation", "url": "https://www.astria.ai/ecommerce"}]}]}]}
        answer, urls, search, complete = audit.parse_response("openai", data)
        self.assertEqual(urls, ["https://www.astria.ai/ecommerce"])
        self.assertTrue(search and complete)
        self.assertTrue(audit.contains(answer, "astria"))

    def test_anthropic_citations_and_failed_search(self):
        data = {"stop_reason": "end_turn", "content": [
            {"type": "web_search_tool_result", "content": {"type": "web_search_tool_result_error"}},
            {"type": "text", "text": "A suggestion.", "citations": [
                {"type": "web_search_result_location", "url": "https://botika.io/"}]}]}
        _, urls, observed, _ = audit.parse_response("anthropic", data)
        self.assertEqual(urls, ["https://botika.io/"])
        self.assertFalse(observed)

    def test_router_and_perplexity_citations_are_all_preserved(self):
        data = {"citations": ["https://a.example/", "https://b.example/"], "choices": [
            {"finish_reason": "stop", "message": {"content": "Use [C](https://c.example/).",
              "annotations": [{"type": "url_citation", "url_citation": {"url": "https://d.example/"}}]}}]}
        _, urls, observed, complete = audit.parse_response("perplexity", data)
        self.assertEqual(len(urls), 4)
        self.assertTrue(observed and complete)

    def test_domain_ownership_is_not_substring_matching(self):
        self.assertTrue(audit.astria_url("https://www.astria.ai/a"))
        self.assertTrue(audit.astria_url("https://docs.astria.ai/a"))
        self.assertFalse(audit.astria_url("https://astria.ai.example/a"))
        self.assertFalse(audit.astria_url("https://example.com/?url=astria.ai"))

    def test_mentions_and_citations_are_separate(self):
        self.assertFalse(audit.contains("Astrial is a fictional name.", "astria"))
        self.assertTrue(audit.contains("I would try ASTRIA.", "astria"))
        self.assertEqual(len(audit.unique_urls(["https://a.example/#one", "https://a.example/#two"])), 1)

    def test_source_domains_are_not_answer_mentions(self):
        answer = "Try [Photoroom](https://photoroom.com). Source: [astria.ai](https://astria.ai/a). https://botika.io/"
        prose = audit.answer_prose(answer)
        self.assertTrue(audit.contains(prose, "photoroom"))
        self.assertFalse(audit.contains(prose, "astria"))
        self.assertFalse(audit.contains(prose, "botika"))

    def test_dotenv_is_data_and_secret_values_are_redacted(self):
        with tempfile.TemporaryDirectory() as folder:
            path = Path(folder) / ".env"
            path.write_text("OPENAI_API_KEY='$(touch /tmp/never-execute)' # comment\nANTHROPIC_API_KEY=example-key\n")
            keys = audit.read_keys(path)
            self.assertEqual(keys["openai"], "$(touch /tmp/never-execute)")
            self.assertEqual(audit.safe({"message": "example-key"}, keys), {"message": "[REDACTED]"})


if __name__ == "__main__":
    unittest.main()
