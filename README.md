# E-Voting OSIS

## Install

```bash
npm install
npm run dev
```

## Generate Token

```bash
npm run generate:tokens
```

## Deploy Vercel

1. Upload project ke GitHub
2. Import ke Vercel
3. Isi environment variables
4. Deploy

## Supabase Schema

### tokens

```sql
create table tokens (
  id uuid primary key default gen_random_uuid(),
  token text unique,
  used boolean default false,
  used_at timestamp
);
```

### votes

```sql
create table votes (
  id uuid primary key default gen_random_uuid(),
  paslon integer,
  token_id uuid,
  created_at timestamp default now()
);
```