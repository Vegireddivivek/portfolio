import fs from 'fs';
import * as cheerio from 'cheerio';

const html = fs.readFileSync('pf.html', 'utf-8');
const $ = cheerio.load(html);

$('img').each((i, el) => {
  const src = $(el).attr('src');
  if (src && src.startsWith('data:image')) {
    const ext = src.split(';')[0].split('/')[1];
    const base64Data = src.replace(/^data:image\/\w+;base64,/, "");
    const buffer = Buffer.from(base64Data, 'base64');
    
    // figure out a name based on class or parent
    let name = `img_${i}.${ext}`;
    if ($(el).parent().hasClass('hero-photo-wrap')) name = `hero.jpg`;
    else if ($(el).parent().hasClass('about-photo')) name = `about.jpg`;
    else if ($(el).closest('.project-item').length > 0) {
      const projTitle = $(el).closest('.project-item').find('.project-title').text().replace(/\s+/g, '_').toLowerCase();
      name = `project_${i}.jpg`;
    }
    
    fs.writeFileSync(`personal-portfolio/src/assets/${name}`, buffer);
    console.log(`Extracted: personal-portfolio/src/assets/${name}`);
  }
});
