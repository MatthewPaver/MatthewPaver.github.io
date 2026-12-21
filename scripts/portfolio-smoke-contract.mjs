// Pure checks shared by the live monitor and local regression tests.
export function inspectPublicPages(home, catalogue) {
  const content = `${home}\n${catalogue}`;
  return [

    { name: 'homepage links to all projects', pass: home.includes('href="work.html"') },
    { name: 'homepage offers the CV', pass: home.includes('/CV.pdf"') },
    { name: 'homepage links to workplace projects', pass: home.includes('href="about.html#shipped"') },
    { name: 'homepage offers a demo', pass: home.includes('href="#demo"') && home.includes('id="demo"') },
    ...['projectlens', 'policylens', 'rag', 'quicksupply'].map(slug => ({ name: 'homepage features ' + slug, pass: home.includes('href="case-' + slug + '.html"') })),
    { name: 'catalogue has search', pass: catalogue.includes('data-catalogue-search') },
    ...['policylens', 'projectlens', 'rag-regression-gate', 'quicksupply', 'winchester', 'lakehouse', 'hr'].map((slug) => ({
      name: `catalogue includes ${slug}`, pass: catalogue.includes(`data-slug="${slug}"`),
    })),
    { name: 'catalogue separates smaller examples', pass: catalogue.includes('id="templates"') },
    { name: 'Can England is an experiments line, not a grid card', pass: catalogue.includes('id="experiments"') && !catalogue.includes('data-slug="england"') },
    { name: 'no private project cards', pass: !/data-status="Private|class="status private"/i.test(content) },
    { name: 'no retired Output Gate or MeetingProof', pass: !/Output Gate|ai-workflow-evaluator|MeetingProof/i.test(content) },
  ];
}
