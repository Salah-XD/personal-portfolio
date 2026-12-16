import { config, fields, collection, singleton } from '@keystatic/core';

export default config({
  storage: import.meta.env.DEV
    ? { kind: 'local' }
    : {
        kind: 'github',
        repo: 'Salah-XD/personal-portfolio',
      },
  collections: {
    blog: collection({
      label: 'Blog Posts',
      slugField: 'title',
      path: 'src/content/blog/*',
      format: { contentField: 'content' },
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        date: fields.date({ label: 'Date', validation: { isRequired: true } }),
        excerpt: fields.text({ label: 'Excerpt', multiline: true }),
        readTime: fields.text({ label: 'Read Time (e.g., 5 min read)' }),
        category: fields.select({
          label: 'Category',
          options: [
            { label: 'Engineering', value: 'Engineering' },
            { label: 'Design', value: 'Design' },
            { label: 'Business', value: 'Business' },
            { label: 'Development', value: 'Development' },
            { label: 'Productivity', value: 'Productivity' },
            { label: 'Research', value: 'Research' },
            { label: 'Space', value: 'Space' },
          ],
          defaultValue: 'Engineering',
        }),
        tags: fields.array(
          fields.text({ label: 'Tag' }),
          {
            label: 'Tags',
            itemLabel: props => props.value || 'New tag',
          }
        ),
        author: fields.text({ label: 'Author', defaultValue: 'Mohd Salahudeen' }),
        authorBio: fields.text({ label: 'Author Bio', defaultValue: 'Founder, software engineer & founder of QSat' }),
        content: fields.markdoc({
          label: 'Content',
          options: {
            image: {
              directory: 'public/images/blog',
              publicPath: '/images/blog/',
            },
          },
        }),
      },
    }),
    ventures: collection({
      label: 'Ventures (companies)',
      slugField: 'name',
      path: 'src/content/ventures/*',
      format: 'json',
      columns: ['name', 'role'],
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        role: fields.text({ label: 'Your role', description: 'e.g. Founder', validation: { isRequired: true } }),
        tagline: fields.text({ label: 'Description', multiline: true, validation: { isRequired: true } }),
        url: fields.url({ label: 'Website' }),
        instagram: fields.url({ label: 'Instagram' }),
        icon: fields.select({
          label: 'Icon (developer mode)',
          options: [
            { label: 'Rocket', value: 'rocket' },
            { label: 'Lightning', value: 'zap' },
            { label: 'Building', value: 'building' },
          ],
          defaultValue: 'rocket',
        }),
        highlights: fields.array(
          fields.object({
            label: fields.text({ label: 'Label', validation: { isRequired: true } }),
            detail: fields.text({ label: 'Detail', validation: { isRequired: true } }),
          }),
          { label: 'Highlights', itemLabel: (props) => props.fields.label.value || 'New highlight' }
        ),
        showPressLink: fields.checkbox({ label: 'Show a link to the Press page on this card' }),
        order: fields.integer({ label: 'Order', description: 'Lower numbers show first.', defaultValue: 10 }),
      },
    }),
    projects: collection({
      label: 'Projects',
      slugField: 'name',
      path: 'src/content/projects/*',
      format: 'json',
      columns: ['name', 'status'],
      schema: {
        name: fields.slug({ name: { label: 'Name' } }),
        displayName: fields.text({
          label: 'Display name (normal mode)',
          description: 'Optional. e.g. "Archify" or "This website". Defaults to the name.',
        }),
        plainDescription: fields.text({
          label: 'Description (normal mode)',
          description: 'Plain English, for non-technical visitors.',
          multiline: true,
          validation: { isRequired: true },
        }),
        description: fields.text({
          label: 'Description (developer mode)',
          description: 'The technical version.',
          multiline: true,
          validation: { isRequired: true },
        }),
        tech: fields.array(fields.text({ label: 'Technology' }), {
          label: 'Tech stack',
          itemLabel: (props) => props.value || 'New item',
        }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Live', value: 'live' },
            { label: 'In development', value: 'development' },
            { label: 'Archived', value: 'archived' },
          ],
          defaultValue: 'live',
        }),
        impact: fields.text({ label: 'Short label', description: 'e.g. Chrome extension, npm package' }),
        url: fields.url({ label: 'Link' }),
        order: fields.integer({ label: 'Order', description: 'Lower numbers show first.', defaultValue: 10 }),
      },
    }),
    publications: collection({
      label: 'Publications',
      slugField: 'title',
      path: 'src/content/publications/*',
      format: 'json',
      columns: ['title', 'status', 'year'],
      schema: {
        title: fields.slug({ name: { label: 'Title' } }),
        status: fields.select({
          label: 'Status',
          description: 'Drafts are saved here but never shown on the site.',
          options: [
            { label: 'Draft (hidden)', value: 'draft' },
            { label: 'Published (shown)', value: 'published' },
          ],
          defaultValue: 'draft',
        }),
        type: fields.select({
          label: 'Type',
          options: [
            { label: 'Journal article', value: 'journal' },
            { label: 'Conference paper', value: 'conference' },
            { label: 'Preprint', value: 'preprint' },
            { label: 'Book or chapter', value: 'book' },
            { label: 'Magazine or article', value: 'article' },
            { label: 'Other', value: 'other' },
          ],
          defaultValue: 'journal',
        }),
        authors: fields.text({ label: 'Authors', description: 'As they appear on the publication.' }),
        venue: fields.text({ label: 'Journal, conference or publisher' }),
        year: fields.integer({ label: 'Year' }),
        date: fields.date({ label: 'Publication date (optional)' }),
        url: fields.url({ label: 'Link to read it' }),
        doi: fields.text({ label: 'DOI', description: 'e.g. 10.1234/abcd.5678' }),
        abstract: fields.text({ label: 'Short summary', multiline: true }),
        citation: fields.text({ label: 'Citation (shown by the Cite button)', multiline: true }),
        featured: fields.checkbox({ label: 'Show on the home page' }),
      },
    }),
  },
  singletons: {
    profile: singleton({
      label: 'Profile (you)',
      path: 'src/content/site/profile',
      format: 'json',
      schema: {
        name: fields.text({ label: 'Full name', validation: { isRequired: true } }),
        handle: fields.text({ label: 'Handle', description: 'e.g. Salah-XD', validation: { isRequired: true } }),
        role: fields.text({ label: 'Role line', description: 'Shown under your name.', validation: { isRequired: true } }),
        location: fields.text({ label: 'Location' }),
        email: fields.text({ label: 'Email', validation: { isRequired: true } }),
        github: fields.url({ label: 'GitHub URL' }),
        linkedin: fields.url({ label: 'LinkedIn URL' }),
        x: fields.url({ label: 'X (Twitter) URL' }),
        portrait: fields.image({
          label: 'Portrait photo',
          directory: 'public/images/site',
          publicPath: '/images/site/',
        }),
        greeting: fields.text({ label: 'Home greeting (normal mode)', description: 'e.g. Hi, I\'m Salah.' }),
        intro: fields.text({ label: 'Home intro (normal mode)', multiline: true }),
        devHeadline: fields.text({ label: 'Home headline (developer mode)', description: 'Typed out in the terminal hero.' }),
        devTagline: fields.text({ label: 'Home tagline (developer mode)', multiline: true }),
        bio: fields.array(fields.text({ label: 'Paragraph', multiline: true }), {
          label: 'About page story',
          description: 'Each item is one paragraph.',
          itemLabel: (props) => props.value.slice(0, 60) || 'New paragraph',
        }),
        focusAreas: fields.array(
          fields.object({
            title: fields.text({ label: 'Title', validation: { isRequired: true } }),
            description: fields.text({ label: 'Description', multiline: true }),
            icon: fields.select({
              label: 'Icon',
              options: [
                { label: 'Code', value: 'code' },
                { label: 'Orbit', value: 'orbit' },
                { label: 'Building', value: 'building' },
                { label: 'Pen', value: 'pen' },
              ],
              defaultValue: 'code',
            }),
          }),
          {
            label: 'What I work on (About page cards)',
            itemLabel: (props) => props.fields.title.value || 'New area',
          }
        ),
        currentlyBuilding: fields.object(
          {
            name: fields.text({ label: 'Name' }),
            url: fields.url({ label: 'URL' }),
            description: fields.text({ label: 'Description', multiline: true }),
          },
          { label: 'Currently building (promo box under blog posts)' }
        ),
        contactHeading: fields.text({ label: 'Contact heading', defaultValue: 'Say hello' }),
        contactText: fields.text({ label: 'Contact text', multiline: true }),
        statusLine: fields.text({ label: 'Status line (developer mode contact JSON)' }),
      },
    }),
    home: singleton({
      label: 'Home page',
      path: 'src/content/site/home',
      format: 'json',
      schema: {
        stats: fields.array(
          fields.object({
            value: fields.text({ label: 'Number', description: 'e.g. 50+', validation: { isRequired: true } }),
            label: fields.text({ label: 'Label', validation: { isRequired: true } }),
          }),
          { label: 'Numbers', itemLabel: (props) => `${props.fields.value.value} ${props.fields.label.value}`.trim() || 'New number' }
        ),
        featuredIn: fields.array(
          fields.object({
            name: fields.text({ label: 'Outlet', validation: { isRequired: true } }),
            url: fields.url({ label: 'Link' }),
          }),
          { label: '"Featured in" strip', itemLabel: (props) => props.fields.name.value || 'New outlet' }
        ),
        highlight: fields.text({ label: 'Strip note', description: 'Short line at the end of the "Featured in" strip.' }),
      },
    }),
    press: singleton({
      label: 'Press page',
      path: 'src/content/site/press',
      format: 'json',
      schema: {
        heading: fields.text({ label: 'Page heading', defaultValue: 'Press' }),
        intro: fields.text({ label: 'Intro', multiline: true }),
        featured: fields.object(
          {
            outlet: fields.text({ label: 'Outlet' }),
            title: fields.text({ label: 'Title' }),
            caption: fields.text({ label: 'Caption', multiline: true }),
            image: fields.image({ label: 'Image', directory: 'public/images/press', publicPath: '/images/press/' }),
            url: fields.url({ label: 'Link (optional)' }),
          },
          { label: 'Featured coverage' }
        ),
        articles: fields.array(
          fields.object({
            outlet: fields.text({ label: 'Outlet', validation: { isRequired: true } }),
            title: fields.text({ label: 'Headline', validation: { isRequired: true } }),
            url: fields.url({ label: 'Link', validation: { isRequired: true } }),
            date: fields.date({ label: 'Date' }),
          }),
          { label: 'Articles', itemLabel: (props) => props.fields.title.value || 'New article' }
        ),
        videos: fields.array(
          fields.object({
            youtubeId: fields.text({ label: 'YouTube video ID', description: 'The part after watch?v=', validation: { isRequired: true } }),
            title: fields.text({ label: 'Title', validation: { isRequired: true } }),
          }),
          { label: 'Videos', itemLabel: (props) => props.fields.title.value || 'New video' }
        ),
        instagram: fields.array(
          fields.object({
            url: fields.url({ label: 'Instagram post or reel URL', validation: { isRequired: true } }),
            caption: fields.text({ label: 'Caption' }),
          }),
          { label: 'Instagram posts', itemLabel: (props) => props.fields.caption.value || 'New post' }
        ),
      },
    }),
    now: singleton({
      label: 'Now (current focus)',
      path: 'src/content/site/now',
      format: 'json',
      schema: {
        lastUpdated: fields.date({
          label: 'Last updated',
          validation: { isRequired: true },
        }),
        mood: fields.text({
          label: 'Mood',
          description: 'Single short phrase, e.g. "shipping mode"',
          validation: { isRequired: true },
        }),
        focus: fields.array(fields.text({ label: 'Item' }), {
          label: 'Focus',
          description: "What you're focused on right now (each item one short line).",
          itemLabel: (props) => props.value || 'New item',
        }),
        learning: fields.array(fields.text({ label: 'Item' }), {
          label: 'Learning',
          description: "What you're currently learning.",
          itemLabel: (props) => props.value || 'New item',
        }),
        notWorkingOn: fields.array(fields.text({ label: 'Item' }), {
          label: 'Not working on',
          description: "Explicit non-goals — things you've decided to skip.",
          itemLabel: (props) => props.value || 'New item',
        }),
      },
    }),
    uses: singleton({
      label: 'Uses (gear & tools)',
      path: 'src/content/site/uses',
      format: 'json',
      schema: {
        sections: fields.array(
          fields.object({
            heading: fields.text({ label: 'Heading', validation: { isRequired: true } }),
            prompt: fields.text({
              label: 'Terminal prompt',
              description: 'Shown above the section, e.g. "apt list --installed | grep editor"',
              validation: { isRequired: true },
            }),
            items: fields.array(
              fields.object({
                name: fields.text({ label: 'Name', validation: { isRequired: true } }),
                detail: fields.text({ label: 'Detail' }),
                url: fields.url({ label: 'URL' }),
              }),
              {
                label: 'Items',
                itemLabel: (props) => props.fields.name.value || 'New item',
              }
            ),
          }),
          {
            label: 'Sections',
            itemLabel: (props) => props.fields.heading.value || 'New section',
          }
        ),
      },
    }),
  },
});
