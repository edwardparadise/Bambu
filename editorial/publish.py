"""Generate the Journal index, standard articles, RSS and sitemap."""
import argparse
import json
import re
from datetime import date, datetime, timezone
from email.utils import format_datetime
from html import escape
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
EDITORIAL = ROOT / 'editorial'
BASE = 'https://bambuinteriors.co.uk/'
CARD_MARKER = '<!-- journal-cards -->'
MAIN_PATTERN = r'<main\b.*?</main>'
CHANNEL_DESCRIPTION = ('Office fit-out, workplace design, commercial refurbishment '
                       'and technical insights from BAMBU Interiors.')


def public_url(route):
    return BASE + route.removesuffix('.html')


def display_date(day):
    return f'{day.day} {day:%B %Y}'


def time_element(day):
    return f'<time datetime="{day.isoformat()}">{display_date(day)}</time>'


def card_id(post):
    return 'journal-start' if post['slug'] == 'introducing-bambu' else post['slug']


def article_page(template, main, post, route, day):
    title, summary = post['title'], post['summary']
    result = re.sub(MAIN_PATTERN, lambda _: main, template, count=1, flags=re.S)
    result = re.sub(r'<title>.*?</title>',
                    lambda _: f'<title>{escape(title)} | BAMBU Journal</title>', result, count=1)
    result = re.sub(r'<meta name="description" content="[^"]*">',
                    lambda _: f'<meta name="description" content="{escape(summary)}">', result)
    result = re.sub(r'<link rel="canonical" href="[^"]*">',
                    lambda _: f'<link rel="canonical" href="{public_url(route)}">', result)

    fields = {'title': title, 'description': summary, 'type': 'article'}
    if image := post.get('image'):
        fields.update({'image': BASE + image['src'], 'image:alt': image['alt']})
    for key, value in fields.items():
        tag = f'<meta property="og:{key}" content="{escape(value)}">'
        pattern = rf'<meta property="og:{key}" content="[^"]*">'
        if re.search(pattern, result):
            result = re.sub(pattern, lambda _: tag, result)
        else:
            result = result.replace('</head>', tag + '</head>', 1)

    author = {'@type': 'Organization', 'name': 'BAMBU Interiors', 'url': BASE}
    metadata = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        'headline': title,
        'description': summary,
        'datePublished': day.isoformat(),
        'mainEntityOfPage': {'@type': 'WebPage', '@id': public_url(route)},
        'author': author,
        'publisher': author,
    }
    json_ld = json.dumps(metadata, ensure_ascii=False).replace('<', '\\u003c')
    tags = (f'<meta property="article:published_time" content="{day.isoformat()}">'
            f'<script type="application/ld+json">{json_ld}</script>')
    return result.replace('</head>', tags + '</head>', 1)


def picture(image, *, in_article):
    css = ' class="journal-launch-visual"' if in_article else ''
    loading = ' loading="lazy"' if in_article else ' fetchpriority="high"'
    caption = f'<figcaption>{escape(image["caption"])}</figcaption>' if in_article else ''
    return (f'<figure{css}><img src="{escape(image["src"])}" width="{image["width"]}" '
            f'height="{image["height"]}" decoding="async"{loading} alt="{escape(image["alt"])}">'
            f'{caption}</figure>')


def render_article(post, day):
    is_launch = post['slug'] == 'introducing-bambu'
    category = escape(post.get('eyebrow', post['category']))
    heading = escape(post['title'])
    lead = escape(post.get('lead', post['summary']))
    css = 'news-entry journal-launch-entry' if is_launch else 'news-entry'
    anchor = f'/journal#{card_id(post)}'
    sections = [f'<h2>{escape(h)}</h2><p>{escape(p)}</p>' for h, p in post['sections']]
    if image := post.get('image'):
        sections.insert(post.get('image_after', len(sections)), picture(image, in_article=True))
    if closing := post.get('closing'):
        sections.append(f'<p>{escape(closing)} <a href="/contact">Get in touch</a>.</p>')
    if links := post.get('links'):
        anchors = ''.join(f'<a href="{escape(href)}">{escape(label)} <span aria-hidden="true">↗</span></a>'
                          for label, href in links)
        sections.append(f'<nav class="journal-related" aria-label="More from BAMBU">{anchors}</nav>')
    return (
        f'<main id="main" class="wrap journal-article-page"><article class="{css}">\n'
        f'<a class="journal-back" href="{anchor}">← Back to the Journal</a>\n'
        f'<p class="kicker">Journal / {category} / {time_element(day)}</p>\n'
        f'<h1>{heading}</h1>\n<p class="lead">{lead}</p>\n'
        + '\n'.join(sections)
        + '\n</article></main>'
    )


def render_card(post, route, day):
    slug = post['slug']
    if post.get('handcrafted'):
        return (EDITORIAL / f'{slug}-card.html.template').read_text().strip()
    heading_id = f'journal-post-{slug}'
    title, summary = escape(post['title']), escape(post['summary'])
    category = escape(post.get('eyebrow', post['category']))
    label = 'Read the launch story' if slug == 'introducing-bambu' else 'Read the article'
    image = picture(post['image'], in_article=False) if post.get('image') else ''
    return (
        f'<article id="{card_id(post)}" class="journal-feature" aria-labelledby="{heading_id}">'
        f'<div class="journal-feature-copy"><p class="kicker">{category} / {time_element(day)}</p>'
        f'<h2 id="{heading_id}">{title}</h2><p>{summary}</p>'
        f'<a class="journal-read-link" href="/{route.removesuffix(".html")}">'
        f'{label} <span aria-hidden="true">↗</span></a></div>{image}</article>'
    )


def generate():
    posts = sorted((post for post in json.loads((EDITORIAL / 'posts.json').read_text())
                    if post.get('published', True)), key=lambda post: post['date'], reverse=True)
    template = (EDITORIAL / 'journal.html.template').read_text()
    if template.count(CARD_MARKER) != 1 or len(re.findall(MAIN_PATTERN, template, re.S)) != 1:
        raise ValueError('The Journal template needs one main element and one card marker.')

    outputs, routes, cards = {}, {}, []
    rss = ET.Element('rss', version='2.0')
    channel = ET.SubElement(rss, 'channel')
    for tag, value in [('title', 'BAMBU Journal'), ('link', public_url('journal')),
                       ('description', CHANNEL_DESCRIPTION)]:
        ET.SubElement(channel, tag).text = value

    for post in posts:
        slug = post['slug']
        if not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*', slug):
            raise ValueError(f'Invalid Journal slug: {slug}')
        route = f'journal-{slug}.html'
        if route in routes:
            raise ValueError(f'Duplicate Journal slug: {slug}')
        day = date.fromisoformat(post['date'])
        routes[route] = day
        if post.get('handcrafted'):
            if not (ROOT / route).is_file():
                raise ValueError(f'Handcrafted Journal article is missing: {route}')
        else:
            outputs[route] = article_page(template, render_article(post, day), post, route, day)
        cards.append(render_card(post, route, day))
        item = ET.SubElement(channel, 'item')
        pub_date = format_datetime(datetime.combine(day, datetime.min.time(), tzinfo=timezone.utc),
                                   usegmt=True)
        for tag, value in [('title', post['title']), ('link', public_url(route)),
                           ('guid', public_url(route)), ('description', post['summary']),
                           ('pubDate', pub_date)]:
            ET.SubElement(item, tag).text = value

    first_card = card_id(posts[0]) if posts else 'supplier-collaboration'
    if not posts:
        template = template.replace('Read the latest journal post', 'Collaborate with BAMBU')
    outputs['journal.html'] = template.replace('{{latest_card}}', first_card).replace(CARD_MARKER, '\n'.join(cards))
    ET.indent(rss, space='  ')
    outputs['journal.xml'] = '<?xml version="1.0" encoding="UTF-8"?>\n' + ET.tostring(rss, encoding='unicode') + '\n'

    sitemap = (ROOT / 'sitemap.xml').read_text()
    journal_entry = r'\s*<url>\s*<loc>' + re.escape(BASE) + r'journal-[^<]+</loc>(?:(?!</url>).)*</url>'
    sitemap = re.sub(journal_entry, '', sitemap, flags=re.S)
    entries = ''.join(f'  <url><loc>{public_url(route)}</loc><lastmod>{day}</lastmod></url>\n'
                      for route, day in routes.items())
    outputs['sitemap.xml'] = sitemap.replace('</urlset>', entries + '</urlset>', 1)
    return outputs


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--check', action='store_true', help='Verify generated files without writing.')
    args = parser.parse_args()
    outputs = generate()
    changed = [name for name, text in outputs.items()
               if not (ROOT / name).exists() or (ROOT / name).read_text() != text]
    if args.check:
        if changed:
            raise SystemExit('Journal generated files differ: ' + ', '.join(changed))
        print('PASS: Journal source, pages, RSS and sitemap are consistent.')
    else:
        for name in changed:
            (ROOT / name).write_text(outputs[name])
        print('Journal pages and discovery files updated.')


if __name__ == '__main__':
    main()
