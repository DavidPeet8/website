import React from "react"
import { MDXProvider } from "@mdx-js/react"

import CodeBlock from "./src/components/codeBlock"
import GitLink from "./src/components/gitlink"
import Link from "./src/components/link"

import "@fontsource-variable/geist"
import "@fontsource-variable/geist-mono"
import "./src/styling/global.sass"

const components = { a: Link, pre: CodeBlock, GitLink }

// Wraps every page, since Gatsby also builds a standalone page for each .mdx file in src/pages
export const wrapRootElement = ({ element }) => (
	<MDXProvider components={components}>{element}</MDXProvider>
)
