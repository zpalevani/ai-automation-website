---
name: license-header-adder
description: Adds the standard open-source license header to new source files. Use involves creating new code files that require copyright attribution.
---

# License Header Adder Skill

This skill ensures that all new source files have the correct copyright header.

## Instructions

1. **Read the Template**:
   First, read the content of the header template file located at `resources/HEADER_TEMPLATE.txt`.

2. **Prepend to File**:
   When creating a new file, such as `.py`, `.java`, `.js`, `.ts`, or `.go`, prepend the target file content with the template content.

3. **Modify Comment Syntax**:
   - For C-style languages, such as Java, JS, TS, C++, keep the `/* ... */` block as is.
   - For Python, Shell, or YAML, convert the block to use `#` comments.
   - For HTML/XML, use `<!-- ... -->`.

## Example Usage

If the user asks to create a Python script for hello world, generate the file with the license header first, followed by the script.
