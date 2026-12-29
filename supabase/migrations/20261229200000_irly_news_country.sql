-- IRLY News per destination (the owner, 2026-12-29): « IRLY Dubai, Bali and
-- Phuket each have their own news ». A news item belongs to one country
-- (ae: the Emirates, id: Bali, th: Phuket); the Home shows the news of the
-- destination on screen, and a notification only reaches the members of
-- that country.
--
-- Every news item written so far was written for Dubai: it stays in the
-- Emirates (nothing deleted, nothing else changed).

alter table public.irly_news add column if not exists country text not null default 'ae' references public.countries (id);
-- admin_news_save writes a whole row: a new item without a destination is IRLY Dubai's (set with admin_news_set_country).
create or replace function private.news_country_default() returns trigger
language plpgsql set search_path = public, private as $$
begin
  new.country := coalesce(new.country, 'ae');
  return new;
end $$;
revoke all on function private.news_country_default() from public, anon, authenticated;
drop trigger if exists irly_news_country_default on public.irly_news;
create trigger irly_news_country_default before insert or update on public.irly_news
  for each row execute function private.news_country_default();
create index if not exists irly_news_country_feed_idx on public.irly_news (country, position, publish_at desc) where status = 'published' and deleted_at is null;

-- The team sees and sets it.
create or replace function private.news_admin_json(n public.irly_news) returns jsonb
language sql stable as $$
  select jsonb_build_object('id', n.id, 'title', n.title, 'subtitle', n.subtitle, 'body', n.body, 'cover_path', n.cover_path,
    'cover_key', n.cover_key, 'gallery_paths', to_jsonb(n.gallery_paths), 'video_path', n.video_path, 'category', n.category,
    'status', n.status, 'state', private.news_state(n), 'publish_at', n.publish_at, 'audience', n.audience, 'position', n.position,
    'cta_label', n.cta_label, 'cta_url', n.cta_url, 'notify', n.notify, 'notified_at', n.notified_at, 'went_live_at', n.went_live_at,
    'created_at', n.created_at, 'updated_at', n.updated_at, 'poll', private.news_poll_json(n), 'country', n.country)
$$;

/** The destination of a news item, content staff and above. Journaled. */
create or replace function public.admin_news_set_country(p_id uuid, p_country text) returns void
language plpgsql security definer set search_path = public, private as $$
declare n public.irly_news;
begin
  perform private.need_photo_staff('content');
  if p_country is null or not exists (select 1 from public.countries c where c.id = p_country) then
    raise exception 'unknown destination' using errcode = '22023';
  end if;
  select * into n from public.irly_news where id = p_id and deleted_at is null for update;
  if n.id is null then raise exception 'this news item no longer exists' using errcode = 'P0002'; end if;
  if n.country = p_country then return; end if;
  -- Once sent, a notification stays where it went: the destination is fixed.
  if n.notified_at is not null then raise exception 'this news item was already sent to its members' using errcode = '22023'; end if;
  update public.irly_news set country = p_country, updated_by = auth.uid(), updated_at = now() where id = p_id;
  perform private.journal('news.country', null, null, 'news', p_id, null, jsonb_build_object('from', n.country, 'to', p_country));
end $$;
revoke all on function public.admin_news_set_country(uuid, text) from public, anon;
grant execute on function public.admin_news_set_country(uuid, text) to authenticated;

/**
 * The Home's content for the destination on screen: as home_feed(), with only
 * the news of that destination's country (p_city: the city shown).
 */
create or replace function public.home_feed_in(p_space text, p_city text) returns jsonb
language plpgsql stable security definer set search_path = public, private as $$
declare
  me uuid := auth.uid();
  sp text := case when p_space = 'girl' and me is not null and private.girl_eligible_unchecked(me) then 'girl' else 'mixte' end;
  k text := coalesce(private.country_of(p_city), 'ae');
begin
  return jsonb_build_object(
    'space', sp,
    'layout', (select jsonb_build_object('version', l.version, 'sections', l.published) from public.home_layouts l where l.flavour = sp),
    'news', coalesce((select jsonb_agg(private.news_member_json(n, false) order by n.position, n.publish_at desc)
      from (select * from public.irly_news x
            where x.status = 'published' and x.publish_at <= now() and x.deleted_at is null and x.audience in (sp, 'both')
              and x.country = k and private.news_visible_to(x, me)
            order by x.position, x.publish_at desc limit 10) n), '[]'::jsonb),
    'banners', coalesce((select jsonb_agg(private.banner_json(b) - 'active' - 'starts_at' - 'ends_at' - 'updated_at' order by b.position, b.created_at desc)
      from (select * from public.irly_banners x
            where x.placement = 'home' and x.audience in (sp, 'both') and private.banner_visible_to(x, me)
            order by x.position, x.created_at desc limit 5) b), '[]'::jsonb));
end $$;
revoke all on function public.home_feed_in(text, text) from public;
grant execute on function public.home_feed_in(text, text) to anon, authenticated;

-- An app without home_feed_in (before this update): the news of the
-- member's own country (the Emirates when signed out or unknown).
create or replace function public.home_feed(p_space text default 'mixte') returns jsonb
language sql stable security definer set search_path = public, private as $$
  select public.home_feed_in(p_space, coalesce((select p.city_id from public.profiles p where p.id = auth.uid()), 'dubai'))
$$;
revoke all on function public.home_feed(text) from public;
grant execute on function public.home_feed(text) to anon, authenticated;

/**
 * As in 20261028500000_irly_admin_cms, to the members of the news item's
 * country only (their region), IRLY Girl items to IRLY Girl members only.
 */
create or replace function private.news_send(p_id uuid) returns integer
language plpgsql security definer set search_path = public, private as $$
declare n public.irly_news; sent integer;
begin
  update public.irly_news set notified_at = now()
  where id = p_id and notify and notified_at is null and status = 'published' and publish_at <= now() and deleted_at is null
  returning * into n;
  if n.id is null then return 0; end if;
  insert into public.notifications (user_id, kind, payload)
  select p.id, 'IRLY_NEWS', jsonb_build_object('news_id', n.id, 'title', n.title, 'girl', n.audience = 'girl')
  from public.profiles p
  where p.deleted_at is null and coalesce(p.region_id, private.country_of(p.city_id), 'ae') = n.country
    and (n.audience <> 'girl' or private.girl_eligible_unchecked(p.id))
  on conflict do nothing;
  get diagnostics sent = row_count;
  perform private.journal('news.notified', null, null, 'news', n.id, null, jsonb_build_object('sent', sent, 'country', n.country));
  return sent;
end $$;
revoke all on function private.news_send(uuid) from public, anon, authenticated;

-- ───────── Les Français à Bali (the owner, 2026-12-29) ─────────
-- Bali gets its official French community, as Phuket has (its own words in
-- local, the other cities keep theirs). Starts with zero members.
update public.community_topics
set cities = array_append(cities, 'bali'),
    local = local || jsonb_build_object('bali', jsonb_build_object(
      'name', 'Les Français à Bali',
      'tagline', 'French speakers in Bali: meetups, tips and plans in French.',
      'description', 'A community for French speakers living in Bali or newly arrived, from Canggu to Ubud, to meet, swap tips, share plans and help each other, in French.'))
where topic = 'francais_ville' and not ('bali' = any (cities));

-- IRLY Activité, IRLY Trip (excursions) and IRLY Network in Bali (the owner,
-- 2026-12-29). Bali's earlier official rows were retired, not deleted
-- (20261108200000): the same rows come back, with their chats and members,
-- in Bali's own words.
update public.community_topics t
set cities = array_append(t.cities, 'bali'), local = t.local || jsonb_build_object('bali', v.words)
from (values
  ('lifestyle', jsonb_build_object('name', 'IRLY Activité',
     'tagline', 'Outings in Bali: beach clubs, sunsets, restaurants, snorkelling and more.',
     'description', 'A community to suggest and discover outings to share in Bali: restaurants, beach clubs, sunsets, surf, snorkelling, yoga, markets and other leisure. Members can suggest their own activities and invite others to join.')),
  ('trip', jsonb_build_object('name', 'IRLY Trip',
     'tagline', 'Discover Bali and its islands and travel with others.',
     'description', 'A community to plan excursions and weekends together in Bali: Nusa Penida, the Gili islands, rice terraces, waterfalls, a sunrise on Mount Batur, and to find travel companions.')),
  ('network', jsonb_build_object('name', 'IRLY Network',
     'tagline', 'Meet people interested in business and networking in Bali.',
     'description', 'A community for entrepreneurs, freelancers, digital nomads and professionals in Bali who want to grow their network, present their business, share their projects and create professional opportunities.'))
) as v(topic, words)
where t.topic = v.topic and not ('bali' = any (t.cities));

update public.communities c
set retired_at = null, name = t.local -> 'bali' ->> 'name', tagline = t.local -> 'bali' ->> 'tagline', description = t.local -> 'bali' ->> 'description'
from public.community_topics t
where c.official and c.city_id = 'bali' and c.parent_id is null and c.deleted_at is null and c.retired_at is not null
  and t.topic = c.topic and c.topic in ('lifestyle', 'trip', 'network') and 'bali' = any (t.cities);
select private.ensure_official_communities();

-- ───────── The opening news of IRLY Bali and IRLY Phuket ─────────
-- Written by IRLY for each destination, published now, without a push
-- notification (notify false). Shown only in its own destination.
insert into public.irly_news (title, subtitle, body, cover_key, category, status, publish_at, audience, position, cta_label, cta_url, notify, first_published_at, country)
select v.title, v.subtitle, v.body, v.cover, 'news', 'published', now(), 'both', -1, 'Voir les communautés', '/communities', false, now(), v.country
from (values
  ('id', 'IRLY ouvre à Bali', 'Communautés, activités et IRLY Girl : Bali est ouverte, et c’est vous qui la faites vivre.', 'roadtrip',
   $b$IRLY est maintenant disponible à Bali. Même app, mêmes règles, avec les lieux, les quartiers et les gens de l’île, de Canggu à Ubud en passant par Seminyak et Uluwatu.

Ce qui est ouvert dès aujourd’hui
- Les communautés officielles IRLY de Bali : IRLY Activité pour les sorties, IRLY Trip pour les excursions, IRLY Network pour le networking et Les Français à Bali.
- IRLY Girl, l’espace réservé aux femmes.
- Les activités autour de vous, la carte, les messages de groupe.

Les premiers arrivés donnent le ton.

Comment utiliser l’app
1. Choisissez Bali : en haut de l’accueil, touchez le nom de votre ville et choisissez Bali. Vous gardez vos groupes et vos messages.
2. Rejoignez des communautés : ouvrez Communautés, rejoignez celles qui vous ressemblent et présentez-vous dans le chat.
3. Trouvez une activité : surf à l’aube, yoga, padel, sortie scooter, coucher de soleil, dîner. Ouvrez l’activité, regardez qui vient, et rejoignez-la.
4. Créez la vôtre : depuis Créer sur l’accueil, choisissez le thème, le lieu, l’heure et le nombre de places. Elle apparaît pour les membres de Bali et un chat de groupe s’ouvre pour s’organiser.
5. Parlez avant de vous voir : chaque activité et chaque communauté a son chat. Mettez-vous d’accord sur le point de rendez-vous.
6. Retrouvez-vous en vrai : c’est le but d’IRLY.

Vous êtes autonomes
IRLY ne planifie pas votre semaine à votre place. Chaque membre peut créer une activité, lancer une sortie, proposer une excursion ou animer une discussion, sans attendre personne. Les communautés vivent de ce que vous y proposez.

Quelques règles simples
- Restez respectueux et accueillez les nouveaux.
- Retrouvez-vous dans des lieux publics pour une première rencontre.
- Signalez tout comportement déplacé depuis le profil ou le message : l’équipe IRLY le traite.

Bienvenue à Bali.$b$),
  ('th', 'IRLY ouvre à Phuket', 'Communautés, activités et IRLY Girl : Phuket est ouverte, et c’est vous qui la faites vivre.', 'phuket',
   $p$IRLY est maintenant disponible à Phuket. Même app, mêmes règles, avec les plages, les quartiers et les gens de l’île : Patong, Kata, Rawai, Chalong, Bang Tao et Phuket Old Town.

Ce qui est ouvert dès aujourd’hui
- Les communautés officielles IRLY de Phuket : IRLY Activité, IRLY Trip pour les excursions dans les îles, IRLY Network, Entrepreneurs et Digital Nomads, IRLY Sport, IRLY Padel Club, IRLY Running Club, IRLY Expat, Colocation en Thaïlande, Les Français en Thaïlande et Les Français à Phuket.
- IRLY Girl, l’espace réservé aux femmes : Girl Activité, Girl Trip, Girl Sport, Girl CEO, Les Françaises en Thaïlande et les autres.
- Les activités autour de vous, la carte, les messages de groupe.

Elles partent toutes de zéro membre : les premiers arrivés donnent le ton.

Comment utiliser l’app
1. Choisissez Phuket : en haut de l’accueil, touchez le nom de votre ville et choisissez la Thaïlande. Vous gardez vos groupes et vos messages.
2. Rejoignez des communautés : ouvrez Communautés, rejoignez celles qui vous ressemblent et présentez-vous dans le chat.
3. Trouvez une activité : excursion à Phi Phi, snorkeling, Muay Thai, padel, beach club, marché de nuit, dîner. Ouvrez l’activité, regardez qui vient, et rejoignez-la.
4. Créez la vôtre : depuis Créer sur l’accueil, choisissez le thème, le lieu, l’heure et le nombre de places. Elle apparaît pour les membres de Phuket et un chat de groupe s’ouvre pour s’organiser.
5. Parlez avant de vous voir : chaque activité et chaque communauté a son chat. Mettez-vous d’accord sur le point de rendez-vous.
6. Retrouvez-vous en vrai : c’est le but d’IRLY.

Vous êtes autonomes
IRLY ne planifie pas votre semaine à votre place. Chaque membre peut créer une activité, lancer une sortie, proposer une excursion ou animer une discussion, sans attendre personne. Les communautés vivent de ce que vous y proposez.

Quelques règles simples
- Restez respectueux et accueillez les nouveaux.
- Retrouvez-vous dans des lieux publics pour une première rencontre.
- Signalez tout comportement déplacé depuis le profil ou le message : l’équipe IRLY le traite.

Bienvenue à Phuket.$p$)
) as v(country, title, subtitle, cover, body)
where not exists (select 1 from public.irly_news n where n.title = v.title and n.country = v.country and n.deleted_at is null);

do $$
begin
  if not exists (select 1 from public.communities where official and deleted_at is null and city_id = 'bali' and topic = 'francais_ville') then
    raise exception 'Les Français à Bali was not created';
  end if;
  if (select count(*) from public.communities where official and deleted_at is null and retired_at is null and city_id = 'bali'
      and topic in ('lifestyle', 'trip', 'network', 'francais_ville')) <> 4 then
    raise exception 'the four official communities of Bali are not all open';
  end if;
  if (select count(*) from public.irly_news where country in ('id', 'th') and title like 'IRLY ouvre à %' and deleted_at is null) <> 2 then
    raise exception 'the opening news of Bali and Phuket were not written';
  end if;
end $$;
