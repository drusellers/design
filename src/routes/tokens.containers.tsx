import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeading } from "../components/PageHeading";
import { ContainerComparisons } from "../components/specimens/ContainerComparisons";
import { ContainerLiveDemo } from "../components/specimens/ContainerLiveDemo";
import stylesheet from "../styles/container-specimens.css?url";

export const Route = createFileRoute("/tokens/containers")({
	head: () => ({
		meta: [{ title: "Containers — Design" }],
		links: [{ rel: "stylesheet", href: stylesheet }],
	}),
	component: Containers,
});

const example = `<main class="container-screen">
  <div class="container-page">
    <header>Page-wide heading and context</header>
    <article class="container-reading">
      Reading-width prose
    </article>
  </div>
</main>`;

function Containers() {
	return (
		<>
			<PageHeading number="08" title="Give the content a comfortable boundary.">
				Screen is the room available. Page organizes the work. Reading keeps a
				sentence from becoming a journey. These are nested responsibilities—not
				mobile, tablet, and desktop breakpoints.
			</PageHeading>
			<ContainerComparisons />
			<ContainerLiveDemo />
			<section
				className="section reading"
				aria-labelledby="container-contract-heading"
			>
				<h2 id="container-contract-heading">
					Choose the boundary for the job.
				</h2>
				<ul className="container-principles">
					<li>
						<strong>Reading:</strong> constrain prose even within a wider
						composition. A rem width isn't a guaranteed character count; face,
						type size, and language change the line.
					</li>
					<li>
						<strong>Page:</strong> a maximum, not a fixed canvas. Our outer page
						width includes both gutters. Reading constrains its text box and
						adds no second set of gutters.
					</li>
					<li>
						<strong>Screen:</strong> use extra space for useful adjacent work,
						not longer sentences. Choose it at the right ancestor; an
						unconstrained child cannot escape a bounded parent.
					</li>
					<li>
						<strong>No width is a breakpoint:</strong> introduce columns when
						the content supports them. Keep DOM reading order meaningful when
						panels stack.
					</li>
				</ul>
				<pre className="container-code">
					<code>{example}</code>
				</pre>
				<p className="muted">
					The workbench already uses the Page ceiling for its entire shell,
					including navigation and gutters. The live specimen therefore has less
					room than the browser window. The large-window drawings show the roles
					independently of that shell.
				</p>
				<p className="muted">
					Inspired by the container diagrams in RANDYS' styleguide; our CSS
					remains the source of the widths. “Screen” here means available
					browser layout space, not physical monitor resolution.
				</p>
				<Link className="control-link" to="/tokens/screens">
					See how pixels, scaling, and windows affect the available room →
				</Link>
			</section>
		</>
	);
}
