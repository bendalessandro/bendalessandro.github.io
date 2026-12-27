import type { APIRoute } from 'astro';
import { links } from '../lib/links';
import { getProjects, categoryLabel, categoryOrder, statusLabel, formatMonth, type Project } from '../lib/projects';

// Longer text for each project, by folder name. A project without an entry still gets its summary and facts.
// Written by hand from the write-ups, so update it (and the text below) when a project changes.
const details: Record<string, string> = {
	'duke-aero-actuator-rig':
		'In guided recovery, a servo steers the parachute by winding and unwinding its brake lines. He leads this project to model how much line the servo has pulled in at any given time. The model takes the servo command and line tension as inputs and accounts for the initial delay, a time constant, and separate maximum speeds for pulling line in and letting it out. The rig, designed in Onshape, measures spool angle with a magnetic angle sensor and line tension with a load cell, with an Arduino to collect the data. The model is meant for hardware-in-the-loop testing, where the real flight computer controls a simulated parachute. The rig is designed in CAD but not yet built, so there are no measurements yet.',
	'duke-aero-guided-recovery-pdb':
		'He determined the power requirements, compared candidate parts in trade tables, estimated power and heat, selected the parts, and drew the multi-sheet KiCad schematic, with input from avionics teammates. The team kept power conversion on a separate board from the logic to keep electrical noise away from sensitive sensors. The wiring was checked pin by pin against the datasheets before layout, which teammates did. The first revision was finalized on November 16, 2026 and has been ordered. It has not been assembled or tested.',
	'egr-101-design-project':
		'A telehandler is a forklift with an extendable arm that can block the operator\'s view to the right and rear. He led electronics and software for a four-person team in Duke\'s first-year engineering design course: defining the software requirements, wiring the sensors to a Raspberry Pi 4B, integrating the radar and camera feeds with the in-cab display, and testing the alerts. Each sensor module pairs an XM125 60 GHz radar with a camera. When the radar detects a nearby obstacle, the display shows a warning and the distance, and a speaker sounds an alert. The team chose the design from 11 complete concepts using a weighted Pugh matrix. He also prototyped an ultra-wideband pedestrian tag system, which was dropped from the final design for lack of time. Results: the radar reliably detected people up to 4 m away and walls up to 6 m away, against a 12 m target. The device ran for 2 hours 15 minutes on a 29.6 Wh battery, against a 24-hour target. The sensor and screen housings passed an IPX4 splash test. The screen housing and rear mount passed 3 ft drop tests, and the side mount broke on concrete. Work continues in spring 2027.',
	'echo-chamber-detection':
		'A solo independent research project at Westtown School, with a faculty advisor. The paper is titled "Which artificial intelligence and natural language processing techniques are effective at quantifying and identifying echo chambers on the internet?" The Python pipeline analyzed 20,316 comments from 997 threads in 40 large subreddits, using Cornell\'s ConvoKit archive. It models topics with TF-IDF and Latent Dirichlet Allocation (LDA) and labels each comment\'s political lean and sentiment with two pretrained BERT-family classifiers. The composite score combines topic narrowness, political polarization, political lean concentration, and sentiment polarization. r/movies scored highest and r/Libertarian lowest. Topic narrowness correlated most strongly with the score (r ≈ 0.70). There was no labeled data to validate the score, so it does not establish whether a given subreddit is an echo chamber.',
	'himcm-2024-hpc-emissions':
		'Written for Problem B of the 2024 High School Mathematical Contest in Modeling (HiMCM). He developed the model of global computing power: a power law fit to TOP500 core counts by rank, extrapolated to every computer with at least 1,000 cores. The team then used linear regression to estimate power use from core count, estimated carbon intensity from U.S. Energy Information Administration data, and compared renewable-energy scenarios for 2030. The paper received a Meritorious designation, placing it in approximately the top 13% of the 501 teams that chose Problem B.',
	'himcm-2025-evacuation-sweep':
		'Written for Problem A of the 2025 HiMCM. He and a teammate split the modeling and programming evenly. They represented a six-room building, a 24-room hospital ward, and an office building as NetworkX graphs, then simulated responders searching the nearest unchecked room and escorting occupants out. For the hospital ward, they ran 500 Monte Carlo trials for each team size from 5 to 15 responders. Adding a sixth responder cut the mean sweep time by 241 seconds, while adding a fifteenth cut it by 26 seconds. The team received the Successful Participant designation.',
	'immc-2025-league-scheduling':
		'Written for the 2025 International Mathematical Modeling Challenge (IMMC). As the main modeler and programmer, he proposed simulated annealing and implemented it in Python. The cost function weights travel distance (50%), climate change (30%), time zones (10%), and elevation gain (10%) for each trip between games. Over 100,000 steps of swapping match days, the cost of a random schedule fell 58%. The team also proposed a way to expand the league to 24 clubs. It received the Successful Participant designation.',
	'm3-2025-heat-resilience':
		'Written for the 2025 MathWorks M3 Challenge, which has a 14-hour time limit. He developed the indoor temperature model, which predicts how a home without air conditioning heats up over 24 hours. It combines heat transfer through the walls and roof, the heat capacity of the air, and sunlight on the unshaded roof, solved with Euler\'s method. For one 88 m² house, the predicted indoor temperature lagged the outdoor temperature by about an hour and a half. The team also projected peak summer electricity demand and scored neighborhood vulnerability using principal component analysis and K-means clustering.',
	'm3-2026-sports-gambling':
		'Written for the 2026 MathWorks M3 Challenge. He helped develop the models and write the paper. The team simulated the disposable income of households from age, region, household size, income, taxes, and essential expenses. It then simulated survey responses to score betting risk, and compared estimated annual losses with the money each household had left.',
};

/** Text summary of the site for AI tools (llmstxt.org). Project titles, roles, dates and tools come from the write-ups. */
export const GET: APIRoute = async ({ site }) => {
	const projects = await getProjects();

	const describe = ({ id, data }: Project) => `#### [${data.title}](${new URL(`/projects/${id}/`, site)})

${data.summary.replace(/^I /, 'He ')}${details[id] ? `\n\n${details[id]}` : ''}

- Role: ${data.role}
${data.team ? `- Team: ${data.team}\n` : ''}- When: ${data.when ?? formatMonth(data.date)}
- Status: ${statusLabel[data.status]}
- Tools: ${data.tools.join(', ')}
${data.links.map(({ label, href }) => `- [${label}](${href})\n`).join('')}`;

	const sections = categoryOrder
		.map((category) => ({ category, items: projects.filter(({ data }) => data.category === category) }))
		.filter(({ items }) => items.length > 0)
		.map(({ category, items }) => `### ${categoryLabel[category]}\n\n${items.map(describe).join('\n')}`);

	return new Response(`# Ben D'Alessandro

> Ben D'Alessandro is an Electrical and Computer Engineering student at Duke University (Class of 2030). He designs electronics, writes software for physical devices, and uses code to analyze data and build mathematical models.

His current work is in student rocketry and engineering design: power electronics and actuator modeling for Duke Aero's guided recovery system, and a radar-and-camera safety device for construction vehicles. Earlier projects include solo natural language processing research and five math modeling contest papers. Each project below links to a full write-up covering the methods, results, and limitations.

## Highlights

- Designed the power distribution board and drew its KiCad schematic for the guided recovery flight computer at Duke Aero, Duke University's student rocketry team. The first revision was finalized in November 2026.
- Leads Duke Aero's project to model the servo that steers the rocket's parachute, including the model, test procedure, and test rig design.
- Led electronics and software for a radar-and-camera device that warns telehandler operators about people and obstacles in their blind spots, designed for Skanska in Duke's EGR 101.
- Built a Python pipeline that scored 40 Reddit communities for echo-chamber behavior, as a solo research project with a faculty advisor.
- Earned a Meritorious designation in the 2024 High School Mathematical Contest in Modeling, approximately the top 13% of the 501 teams that chose the same problem.
- Main modeler and programmer for a 2025 International Mathematical Modeling Challenge entry that cut the cost of a global sports league schedule by 58% using simulated annealing.

## Experience

- Duke Aero, guided recovery (Sep 2026 to present): power distribution board design and schematic for the avionics team, and project lead for the actuator modeling rig on the recovery team.
- Duke EGR 101, engineering design for Skanska (Sep to Dec 2026): electronics and software lead on a team of four. The project continues in spring 2027.
- Independent research at Westtown School (summer 2025 to May 2026): solo researcher with a faculty advisor, presented at a school event.
- Math modeling contests (2024 to 2026): HiMCM 2024 and 2025, IMMC 2025, and the MathWorks M3 Challenge 2025 and 2026.

## Projects

${sections.join('\n')}
## Skills

- Electronics and embedded systems: KiCad schematic design, power requirements and part selection, Raspberry Pi, Arduino, radar and camera integration, sensor wiring
- Mechanical design and prototyping: Onshape CAD, 3D printing, test rig design, test procedures
- Programming and data analysis: Python, NumPy, pandas, scikit-learn, Matplotlib, NetworkX, Git
- Natural language processing: Hugging Face Transformers, pretrained BERT classifiers, LDA topic modeling, TF-IDF
- Mathematical modeling: Monte Carlo simulation, simulated annealing, regression, graph models, Euler's method, sensitivity analysis

## Education

- Duke University, B.S.E. in Electrical and Computer Engineering, Class of 2030
- Westtown School, where he completed his independent research project

## Contact

- Website: ${site}
- All projects: ${new URL('/projects/', site)}
- Contact page: ${new URL('/contact/', site)}
- Email: ben.dalessandro@duke.edu
${links.map(({ label, href }) => `- ${label}: ${href}`).join('\n')}
`);
};
