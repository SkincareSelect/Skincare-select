-- Add editable homepage campaign content to store settings.
alter table public.store_settings add column if not exists campaign_eyebrow text not null default 'Featured campaign';
alter table public.store_settings add column if not exists campaign_type text not null default 'Promotion';
alter table public.store_settings add column if not exists campaign_active boolean not null default true;
alter table public.store_settings add column if not exists campaign_title text not null default 'Thoughtful finds for modern living';
alter table public.store_settings add column if not exists campaign_description text not null default 'Explore a considered selection of fashion, fragrances, beauty, accessories, home and everyday essentials from Zhurie & Co.';
alter table public.store_settings add column if not exists campaign_visual text not null default '✨';
alter table public.store_settings add column if not exists campaign_footer text not null default 'New customer savings available';
alter table public.store_settings add column if not exists campaign_offer text not null default 'Explore the collection';

alter table public.store_settings alter column campaign_title set default 'Thoughtful finds for modern living';
alter table public.store_settings alter column campaign_description set default 'Explore a considered selection of fashion, fragrances, beauty, accessories, home and everyday essentials from Zhurie & Co.';
alter table public.store_settings alter column campaign_offer set default 'Explore the collection';
