#!/usr/bin/env python3
"""Export complete page comparisons and the editorially reviewed priority table."""
import collections
import csv
import hashlib
import json
from pathlib import Path
import re
import citation_gap_audit as audit

WORK = audit.WORK

MODULES = [
    {"id": "batch_catalog_kit", "title": "Publish a runnable SKU/variant batch starter kit", "questions": [8,13,15,39,41,42,43,44,45,47],
     "type": "missing operational example", "missing": "Downloadable SKU/colorway/reference/template manifest, folder mapping, runnable API/CLI example, status polling, retry handling and export naming. Use verified variant references rather than inventing colorways.",
     "existing": "Production Workspaces already explains templates, fixed backgrounds and a SKU ledger; API docs document individual calls. The gap is an end-to-end runnable catalog example, not the idea of batching.",
     "target": "https://www.astria.ai/articles/features/production-workspaces/", "confidence": "high"},
    {"id": "on_model_walkthrough", "title": "Add an annotated reference-to-on-model walkthrough", "questions": [11,12,15,17,18,19],
     "type": "missing operational walkthrough", "missing": "Show upload/reference creation, product and cast roles, template/model selection, generation and source-to-output review. Add shoe, bag-scale and swimwear examples and a supplier-input checklist; do not promise perfect preservation.",
     "existing": "Flat Lay to On-Model, Footwear and Product Photography already explain inputs, use cases and limitations. They do not give the same task-specific, annotated execution paths as cited tool tutorials.",
     "target": "https://www.astria.ai/articles/flat-lay-to-on-model/", "confidence": "high"},
    {"id": "accuracy_repairs", "title": "Add a symptom-to-correction product-accuracy guide", "questions": [21,23,27,28,30],
     "type": "missing operational facts", "missing": "For changed buttons/prints, color casts, distorted labels, altered soles and flattering fit, explain what to recapture, what to protect as an original layer, what a supported local edit can fix, and what to reject. Include tested color-reference and label-compositing procedures.",
     "existing": "Astria already has fidelity checklists, source-grounded model tests and warnings about hidden geometry. The gap is repair/capture procedures, not another generic checklist or a promise of exact AI reconstruction.",
     "target": "https://www.astria.ai/articles/ai-product-photography/", "confidence": "high"},
    {"id": "phone_first_capture", "title": "Add a phone-first clothing capture and planning guide", "questions": [1,3,5,10],
     "type": "missing task coverage", "missing": "Give a small-team setup, natural-light and camera guidance, garment preparation, a shoot-day batching plan, and a qualitative DIY/studio/AI decision matrix. Link the already-existing shot-list and brief material.",
     "existing": "AI Fashion Photoshoots and the hybrid-studio guide focus on AI production and evidence capture. They are thinner on the practical DIY setup buyers ask about before choosing AI.",
     "target": "https://www.astria.ai/articles/ai-fashion-photoshoot-guide/", "confidence": "high"},
    {"id": "rights_trust_checklist", "title": "Publish a source-linked image-rights and provider-trust checklist", "questions": [15,20,32,60],
     "type": "missing buyer checklist", "missing": "List questions about supplier-image permission, likeness authorization, output rights, data retention and training use, subcontractors, disclosure and review ownership. Answer Astria-specific items from current first-party policies; distinguish jurisdiction-dependent legal questions.",
     "existing": "Virtual Try-On explains the privacy distinction and product-proof limits; the FAQ has retention information. There is no consolidated, source-linked checklist covering these buyer decisions.",
     "target": "https://www.astria.ai/articles/virtual-try-on-for-fashion-brands/", "confidence": "medium"},
    {"id": "rush_without_studio", "title": "Explain a rushed launch or freelance job without owning a studio", "questions": [4,6,58],
     "type": "missing practical decision path", "missing": "Separate ready-reference production from local physical capture, remote direction and outsourced rush photography. State the prerequisites for avoiding sample shipping and give a deadline/approval plan rather than a blanket delivery promise.",
     "existing": "The hybrid workflow explains the roles of physical evidence and generated derivatives; lookbook guides cover production. The urgent, no-studio execution choices are not presented as a direct decision path.",
     "target": "https://www.astria.ai/articles/ai-product-photography-vs-studio/", "confidence": "medium"},
    {"id": "collaborative_review_sop", "title": "Document a designer/ecommerce/client review SOP", "questions": [46,57,59],
     "type": "missing team workflow", "missing": "Walk through sharing a project, comparing source and output, assigning product versus creative reviewers, writing actionable comments, and handing off approved files. Separate demonstrated product features from an external team procedure.",
     "existing": "Production Workspaces describes shared context and approval criteria, but lacks a hands-on, role-based review and client-delivery walkthrough.",
     "target": "https://www.astria.ai/articles/features/production-workspaces/", "confidence": "high"},
    {"id": "campaign_variant_walkthrough", "title": "Show one product becoming a controlled campaign-variant set", "questions": [51,52,54],
     "type": "missing operational example", "missing": "Use one approved product reference to make static ad and seasonal variants, define which elements can change, generate a small controlled set, review product consistency and export channel crops.",
     "existing": "Fashion Video Ads already explains hypotheses and one-variable tests; product/prompt guides describe invariants. Missing is the concrete static-creative generation and batching example, not A/B-testing theory.",
     "target": "https://www.astria.ai/articles/fashion-video-ads-guide/", "confidence": "high"},
    {"id": "bottle_scene_recipe", "title": "Add a bottle-photo-to-lifestyle recipe with label protection", "questions": [27,55,56],
     "type": "missing task walkthrough", "missing": "Show preparing a real bottle photo, dealing with glare and label legibility, building a lifestyle scene, retaining approved packaging/text, and reviewing the final asset. Use tested settings, not copied aperture ranges as universal rules.",
     "existing": "Beauty and Supplement prompt guides provide rich briefs and accuracy safeguards. They are not full image-preparation, compositing and generation walkthroughs.",
     "target": "https://www.astria.ai/articles/beauty-product-photography-prompts/", "confidence": "high"},
    {"id": "measured_production_case", "title": "Publish a measured accepted-asset production case study", "questions": [50,57,59],
     "type": "missing measured evidence", "missing": "Report baseline and AI operator hours, reference preparation, review/rework, accepted assets, sample size and elapsed delivery for a real authorized project. Include the measurement worksheet; do not invent savings or reuse vendor claims.",
     "existing": "Astria already explains cost per approved asset and runs model-quality benchmarks. Those are not a measured team-production before/after case study.",
     "target": "https://www.astria.ai/articles/product-photography-cost-per-sku/", "confidence": "medium"},
    {"id": "reference_roles_walkthrough", "title": "Demonstrate separate cast, product and art-direction references", "questions": [33,37],
     "type": "missing operational example", "missing": "Show how to create/select the identity reference, keep it fixed across poses, translate a mood board into concrete photographic settings, and save the approved setup. Explain unsupported combinations rather than adding generic LoRA/seed claims.",
     "existing": "Consistency and workspace pages already explain stored identity and reusable templates. The missing element is an annotated creation/selection example, not another statement that reuse is possible.",
     "target": "https://www.astria.ai/articles/consistent-ai-fashion-models/", "confidence": "medium"},
    {"id": "kidswear_without_model", "title": "Add a kidswear-without-a-child-shoot guide", "questions": [16],
     "type": "missing specific topic", "missing": "Explain flat-lay and mannequin alternatives, proportional/fit limits, input views, and verified provider restrictions. Do not assume Astria supports child-model generation or substitute adult bodies as fit evidence.",
     "existing": "General on-model and casting guides do not directly address this kidswear production question.",
     "target": "https://www.astria.ai/articles/flat-lay-to-on-model/", "confidence": "medium"},
    {"id": "image_to_video_walkthrough", "title": "Add a single-product-image-to-social-video walkthrough", "questions": [53],
     "type": "missing operational walkthrough", "missing": "Show selecting a supported image-to-video route, supplying the approved first frame/reference, directing bounded motion, reviewing product drift and exporting a social crop. Record actual supported options.",
     "existing": "Product-video and fashion-film guides discuss motion, shot planning and delivery, but do not provide this simplest single-image execution path.",
     "target": "https://www.astria.ai/articles/apparel-product-video-guide/", "confidence": "high"},
    {"id": "coding_assistant_walkthrough", "title": "Publish the coding-assistant catalog walkthrough", "questions": [48],
     "type": "missing live task guide", "missing": "Document connecting an assistant to supported Astria tools, reading a SKU manifest, generating a bounded pilot and organizing reviewed output files. Link the existing API documentation.",
     "existing": "The closest live pages are API and workspace documentation. Local Codex/Claude workflow drafts exist, but this audit did not find them as usable live pages.",
     "target": "https://docs.astria.ai/docs/api/overview/", "confidence": "high"},
]

REJECTIONS = [
    {"questions":[2,9,24],"reason":"Photo views, brief contents and reference checklists already exist in Astria's product, prompt and lookbook guides. Improve routing or opening clarity if useful; do not call these absent facts."},
    {"questions":[14,25,28],"reason":"Competitor claims of accurate hidden backs, perfect lace or unchanged geometry are not verified capabilities. Do not count a missing guarantee as a content gap. For Q28 only the protected-original/local-edit procedure is retained."},
    {"questions":[26,29],"reason":"Fidelity checks, anatomy checks and pass/correct/reject review already exist. A vendor's 8/10 publishing threshold is not a justified universal product-truth standard."},
    {"questions":[31,34,35,36,38,44,49],"reason":"Brand consistency, lookbook sequencing/story, reuse, SKU ledgers and pilot testing already have live coverage. Retained Q44 priority is a downloadable runnable manifest example, not the claim that labeling is missing."},
    {"questions":[12,19,25,28],"reason":"Do not turn instructions to preserve a product into promises of perfect garment/swimwear/lace/sole preservation. Walkthroughs must include review and capability limits."},
]


def write_csv(path, rows):
    with path.open("w", newline="") as handle:
        writer = csv.DictWriter(handle, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)


def main():
    audit.export_features()
    manifest = json.loads((WORK / "manifest.json").read_text())
    questions = {q["question_id"]: q for q in manifest["questions"]}
    comparisons = {p["question_id"]: p for p in [json.loads(f.read_text()) for f in (WORK / "comparisons").glob("*.json")]}
    features = {p["url"]: p for p in [json.loads(f.read_text()) for f in (WORK / "features").glob("*.json")]}
    with (WORK / "page-features.csv").open(newline="") as handle:
        page_rows = {p["url"]: p for p in csv.DictReader(handle)}
    rank_rows = []
    for module in MODULES:
        sources = collections.defaultdict(set)
        for q in module["questions"]:
            for gap in comparisons[str(q)]["gaps"]:
                for url in gap["supporting_source_urls"]:
                    sources[url].add(str(q))
        if module["id"] == "rights_trust_checklist":
            official = "https://www.ai.gov.au/sites/default/files/2026-05/Questions-to-ask-AI-suppliers.pdf"
            if features.get(official,{}).get("usable"):
                sources[official].add("60")
        assert all(any(str(q) in ids for ids in sources.values()) for q in module["questions"]), module["id"]
        evidence = sorted(sources, key=lambda u:(-len(sources[u]), u))
        row = {"priority_id":module["id"],"questions_addressed":len(set(module["questions"])),
               "question_ids":json.dumps(sorted(module["questions"])), "missing_page_or_fact":module["title"],
               "change_type":module["type"],"specific_missing_content":module["missing"],
               "existing_astria_coverage":module["existing"],"astria_target_url":module["target"],
               "supporting_cited_urls":json.dumps(evidence),"confidence":module["confidence"],
               "count_meaning":"Distinct audited questions this intervention could address; not predicted or guaranteed citation wins."}
        rank_rows.append(row)
    rank_rows.sort(key=lambda r:(-r["questions_addressed"],r["priority_id"]))
    for i,row in enumerate(rank_rows,1):row["rank"]=i
    write_csv(WORK / "missing-content-ranked.csv",rank_rows)

    joined = []
    for page in manifest["pages"]:
        source = page_rows[page["url"]]
        feature = features[page["url"]]
        match_map = {m["question_id"]:m for m in feature.get("matches",[])}
        for qid in page["questions"]:
            comp = comparisons[qid]
            owned = comp["astria_assessment"][0]
            own_feature = page_rows[owned["url"]]
            match = match_map.get(qid,{})
            usable = feature.get("usable") is True and feature["analysis_status"]=="ok"
            priorities = [m for m in MODULES if int(qid) in m["questions"]]
            supported = [m["id"] for m in priorities if any(page["url"] in g["supporting_source_urls"] for g in comp["gaps"])]
            if page["url"] == "https://www.ai.gov.au/sites/default/files/2026-05/Questions-to-ask-AI-suppliers.pdf" and qid == "60":
                supported.append("rights_trust_checklist")
            status = "readable" if usable else source["status"]
            comment = "Compare the observed page features; format presence does not establish citation causality."
            if not usable:
                comment = "Content unavailable or unusable; missing features are unknown, not confirmed absent."
            elif match.get("relevance") == "irrelevant":
                comment = "Retrieved citation is off-topic for this question; excluded from priority support."
            joined.append({"question_id":qid,"question":questions[qid]["question"],"category":questions[qid]["category"],
                "engines_citing_source":json.dumps(sorted({a.split(':')[0] for a in page["answers"] if a.endswith(':'+qid)})),
                "cited_url":page["url"],"original_cited_urls":json.dumps(page["original_urls"]),"source_status":status,
                "source_first_50_answers_question":match.get("first_50_answer","unknown") if usable else "unknown",
                "source_opening_summary":source["opening_answer_summary"] if usable else "unknown",
                "source_numbers":source["specific_numbers"] if usable else "unknown",
                "source_comparison_table":source["comparison_table"] if usable else "unknown",
                "source_step_by_step":source["step_by_step"] if usable else "unknown",
                "source_author":source["author"],"source_last_updated":source["last_updated_date"],
                "source_update_date_kind":source["updated_date_source"],"source_published_date":source["published_date"],
                "source_relevance":match.get("relevance","unknown") if usable else "unknown",
                "astria_primary_page":owned["url"],"astria_first_50_answers_question":owned["first_50_answer"],
                "astria_opening_summary":own_feature["opening_answer_summary"],"astria_numbers":own_feature["specific_numbers"],
                "astria_comparison_table":own_feature["comparison_table"],"astria_step_by_step":own_feature["step_by_step"],
                "astria_author":own_feature["author"],"astria_last_updated":own_feature["last_updated_date"],
                "astria_update_date_kind":own_feature["updated_date_source"],"astria_existing_sections":owned["existing_sections"],
                "additional_astria_pages":json.dumps([a["url"] for a in comp["astria_assessment"][1:]]),
                "question_priority_ids":json.dumps([m["id"] for m in priorities]),
                "source_supporting_priority_ids":json.dumps(sorted(set(supported))),"comparison_note":comment})
    joined.sort(key=lambda r:(int(r["question_id"]),r["cited_url"]))
    write_csv(WORK / "question-page-comparison.csv",joined)
    comparison_rows=[]
    for qid in sorted(questions,key=int):
        comp=comparisons[qid]
        comparison_rows.append({"question_id":qid,"question":questions[qid]["question"],
            "primary_astria_url":comp["astria_assessment"][0]["url"],
            "first_50_answer":comp["astria_assessment"][0]["first_50_answer"],
            "existing_coverage":comp["astria_assessment"][0]["existing_sections"],
            "all_astria_assessments":json.dumps(comp["astria_assessment"],ensure_ascii=False),
            "reviewed_priority_ids":json.dumps([m["id"] for m in MODULES if int(qid) in m["questions"]]),
            "source_urls_reviewed":sum(qid in p["questions"] for p in manifest["pages"])})
    write_csv(WORK / "question-topic-summary.csv",comparison_rows)

    source_features=[p for p in features.values() if not p['owned']]
    summary={"date":"2026-10-14","source_results_file":manifest["results_file"],
        "source_results_sha256":hashlib.sha256((audit.ROOT/manifest["results_file"]).read_bytes()).hexdigest(),
        "missed_engine_answers":179,"distinct_questions":60,"cited_urls_attempted":len(source_features),
        "usable_cited_pages":sum(p.get('usable') is True for p in source_features),
        "unavailable_or_unusable_cited_pages":sum(p.get('usable') is not True for p in source_features),
        "astria_urls_attempted":sum(p['owned'] for p in features.values()),
        "usable_astria_pages":sum(p['owned'] and p.get('usable') is True for p in features.values()),
        "question_url_comparison_rows":len(joined),"ranked_interventions":len(rank_rows),
        "primary_astria_first_50_answer_counts":dict(collections.Counter(x['astria_assessment'][0]['first_50_answer'] for x in comparisons.values())),
        "ranking_unit":"Distinct question IDs with relevant source evidence for the reviewed intervention. Counts overlap and must not be summed. These are coverage opportunities, not causal citation-win forecasts.",
        "method":"All cited URLs fetched via Exa; anonymous direct HTML requests checked availability and metadata. LLM-assisted page extraction and comparisons; literal opening anchors checked, update labels validated, unsupported URLs discarded. Live Astria topic mapping and priority review performed editorially.",
        "date_rule":"Visible updated/reviewed label where verified; otherwise HTML dateModified, separately labeled. Publication date and copyright year never substituted.",
        "numbers_rule":"Representative source-stated numeric examples, not independently validated performance. Monetary examples stay in internal research and are not recommended for public content.",
        "absence_rule":"not_found means not found in retrieved material, not confirmed absent. Unavailable or truncated material remains unknown.",
        "scope_limit":"Live Astria inventory covers repository article URLs plus official product, academy, workspace and API/FAQ pages; it is not a proof that no other Astria URL exists.",
        "extraction_model":audit.MODEL,"rejected_gap_categories":REJECTIONS}
    opening_summary = WORK/'opening-verification-summary.json'
    if opening_summary.exists():summary['literal_opening_verification']=json.loads(opening_summary.read_text())
    audit.save(WORK/'audit-summary.json',summary)
    audit.save(WORK/'editorial-review.json',{'priorities':MODULES,'rejections':REJECTIONS})
    print(json.dumps({k:summary[k] for k in ('cited_urls_attempted','usable_cited_pages','unavailable_or_unusable_cited_pages','question_url_comparison_rows','ranked_interventions')},indent=2))
    for row in rank_rows:print(row['questions_addressed'],row['missing_page_or_fact'])


if __name__=='__main__':main()
