# Antigravity Skills Lab Completion Notes

The four lab skills have been added to `.agents/skills/`:

- `git-commit-formatter`
- `license-header-adder`
- `json-to-pydantic`
- `database-schema-validator`

Practice files from the lab have also been created:

- `my_script.py` demonstrates the license header skill.
- `product.json` and `product_model.py` demonstrate the JSON to Pydantic skill.
- `bad_schema.sql` demonstrates schema validation failures.
- `fixed_schema.sql` shows a corrected version of the schema.

Expected schema validation findings for `bad_schema.sql`:

- Remove `DROP TABLE IF EXISTS legacy_users;`.
- Rename `userProfile` to `user_profile`.
- Add an `id INT PRIMARY KEY` column to the `posts` table.
