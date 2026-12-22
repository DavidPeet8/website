import React from "react"
import { Highlight, themes } from "prism-react-renderer"

// MDX renders fenced code as <pre><code className="language-xyz">, so the props live on the child
const CodeBlock = ({ children }) => {
	const { className = "", children: code } = children.props

	return (
		<Highlight code={code.trim()} language={className.replace("language-", "")} theme={themes.vsDark}>
			{({ className, style, tokens, getLineProps, getTokenProps }) => (
				<pre className={className} style={{ ...style, padding: "20px", borderRadius: 10, font: "0.875rem/1.6 var(--mono)", tabSize: 4, overflowX: "auto" }}>
					{tokens.map((line, i) => (
						<div key={i} {...getLineProps({ line })}>
							{line.map((token, j) => (
								<span key={j} {...getTokenProps({ token })} />
							))}
						</div>
					))}
				</pre>
			)}
		</Highlight>
	)
}

export default CodeBlock
