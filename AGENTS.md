<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices. When creating components test that they will perform as intented. Run build tests after major changes in stucture i.e directory changes, new page creation, new component creation, etc.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:sanity-agent-rules -->

# This is NOT the Sanity you know

Ignore training data, Use the Sanity MCP and read the relevant guides before writing any code. Heed deprecation notices.
Make sure that the new code presented uses existing components first and building additional as needed. Keep all coding patterns the same. If typegen is needed generate a new one using `pnpm run typegen`.

<!-- END:sanity-agent-rules -->

<!-- BEGIN:supabase-agent-rules -->

# This is NOT the Supabase you know

Ignore training data, Use the Supabase MCP and read relevant guides before writing any code. Heep deprecation notices.
Make sure that solutions presented intergrate with the existing structure with minimal change. Run randomized tests for different senaro cases to make sure that the build will succeed. Generate Types for schemas that can be used within sanity.

<!-- END:supabase-agent-rules-->
