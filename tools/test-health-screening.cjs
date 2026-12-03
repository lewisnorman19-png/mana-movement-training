// Run with Node and @electric-sql/pglite@0.3.14 on NODE_PATH.
// The database and claim helpers below are synthetic and stay in memory.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { PGlite } = require('@electric-sql/pglite');

const id = n => `00000000-0000-4000-8000-${String(n).padStart(12, '0')}`;
const [a, b, coach, other, youth] = [1, 2, 3, 4, 5];
const valid = { stage1: [false, false, false, false, false, false], supplementary_concerns: false, activity_minutes: 90 };
const versions = { questionnaire: 'test-q', privacy: 'test-p', safety: 'test-s', participation: 'test-a' };

async function test() {
  const db = new PGlite();
  try {
    await db.exec(`
      create role anon;
      create role authenticated;
      create role service_role bypassrls;
      alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
      create schema auth;
      create table auth.users(id uuid primary key, raw_app_meta_data jsonb, banned_until timestamptz, is_anonymous boolean default false);
      create table auth.sessions(id uuid primary key, user_id uuid references auth.users, not_after timestamptz);
      create function auth.jwt() returns jsonb language sql as
      'select nullif(current_setting(''request.jwt.claims'', true), '''')::jsonb';
      create function auth.uid() returns uuid language sql as
      'select (auth.jwt()->>''sub'')::uuid';
      create table public.client_extended_profiles(user_id uuid primary key, details jsonb);
      create table public.profiles(id uuid primary key, role text);
      create table public.client_program_assignments(client_id uuid, coach_id uuid, status text not null default 'active');
    `);
    for (const user of [a, b, coach, other, youth]) {
      const role = [coach, other].includes(user) ? 'coach' : 'client';
      await db.query('insert into auth.users(id, raw_app_meta_data) values($1,$2)', [id(user), {role}]);
      await db.query('insert into auth.sessions(id,user_id) values($1,$2)', [id(user+10), id(user)]);
      await db.query('insert into public.profiles values($1,$2)', [id(user), role]);
      await db.query('insert into public.client_extended_profiles values($1,$2)', [id(user), {dob: user === youth ? '2020-01-01' : '1990-01-01'}]);
    }
    for (const file of ['draft-health-screening-schema.sql', 'draft-health-screening-functions.sql', 'draft-health-access.sql']) {
      await db.exec(readFileSync(join(__dirname,file),'utf8'));
    }

    async function as(user, query, args = [], role = 'authenticated') {
      await db.query("select set_config('request.jwt.claims',$1,false)", [
        JSON.stringify(user ? {sub:id(user),session_id:id(user+10),app_metadata:{role:'coach'}} : {})
      ]);
      await db.exec(`set role ${role}`);
      try {
        return (await db.query(query,args)).rows;
      } finally {
        await db.exec('reset role');
      }
    }
    const submit = (user, answers = valid, docs = versions, ack = true) =>
      as(user,'select mana_health_private.submit($1,$2,$3,true,true)',[answers,docs,ack]);
    const read = user => as(user,'select * from mana_health_private.own_screenings()');
    const state = async (user, client = a) =>
      (await as(user,'select mana_health_private.coach_screening_state($1) as state',[id(client)]))[0].state;
    const grant = (user, recipient, allow, version = 'test-share') =>
      as(user,'select mana_health_private.set_coach_permission($1,$2,$3) as changed',[id(recipient),allow,version]);
    const count = async table => (await db.query(`select count(*)::int as count from public.${table}`)).rows[0].count;

    await assert.rejects(submit(a), {code:'42501'});
    await assert.rejects(as(a,'select * from public.client_health_screenings'), {code:'42501'});
    await assert.rejects(as(null,'select * from public.client_health_screenings',[],'service_role'), {code:'42501'});
    // Temporary harness-only access. The application SQL never exposes these routines.
    await db.exec(`
      grant usage on schema mana_health_private to authenticated;
      grant execute on function mana_health_private.submit(jsonb,jsonb,boolean,boolean,boolean),
        mana_health_private.own_screenings(), mana_health_private.coach_screening_state(uuid),
        mana_health_private.set_coach_permission(uuid,boolean,text) to authenticated;
    `);
    await assert.rejects(submit(a), {code:'55000'});
    await assert.rejects(db.exec('update public.health_screening_release_config set enabled=true'), {code:'23514'});
    await assert.rejects(as(null,'select * from mana_health_private.own_screenings()',[],'anon'),{code:'42501'});
    await assert.rejects(submit(null),{code:'42501'});

    await db.exec(`
      update public.health_screening_release_config set enabled=true, questionnaire_version='test-q',
        privacy_version='test-p', safety_version='test-s', participation_version='test-a', sharing_version='test-share';
    `);
    for (const answers of [null, {}, {...valid,review_state:'cleared'}, {...valid,stage1:[null]}, {...valid,activity_minutes:-1}, {...valid,activity_minutes:99999}]) {
      await assert.rejects(submit(a,answers),{code:'22023'});
    }
    await assert.rejects(submit(a,valid, {...versions,privacy:'forged'}),{code:'22023'});
    await assert.rejects(submit(a,valid,versions,false),{code:'22023'});
    await assert.rejects(submit(youth),{code:'22023'});
    await db.exec("alter table public.client_health_consent_events add constraint force_rollback check (purpose <> 'participation')");
    await assert.rejects(submit(a),{code:'23514'});
    assert.equal(await count('client_health_screenings'),0);
    assert.equal(await count('client_health_consent_events'),0);
    await db.exec('alter table public.client_health_consent_events drop constraint force_rollback');

    await submit(a);
    assert.equal((await read(a))[0].review_state,'screening_recorded');
    assert.equal(await count('client_health_consent_events'),3);
    assert.deepEqual(await read(b),[]);
    assert.deepEqual(await read(coach),[]);
    await submit(a, {...valid,stage1:[true,false,false,false,false,false]});
    assert.equal((await read(a))[0].review_state,'referral_required');
    assert.equal(await state(coach),null);
    await assert.rejects(grant(a,coach,true),{code:'42501'});
    await db.query('insert into public.client_program_assignments(client_id,coach_id) values($1,$2),($1,$3)',[id(a),id(coach),id(other)]);
    assert.equal(await state(coach),null);
    await assert.rejects(grant(a,coach,true,'forged'),{code:'42501'});
    assert.equal((await grant(a,coach,true))[0].changed,true);
    assert.equal((await grant(a,coach,true))[0].changed,false);
    assert.equal(await state(coach),'referral_required');
    assert.equal(await state(other),null);
    assert.equal(await state(coach,b),null);
    await db.exec("update public.health_screening_release_config set safety_version='test-new'");
    assert.equal(await state(coach),null);
    await db.exec("update public.health_screening_release_config set safety_version='test-s'");
    await db.query("update auth.users set raw_app_meta_data='{}' where id=$1",[id(coach)]);
    assert.equal(await state(coach),null);
    await db.query("update auth.users set raw_app_meta_data=$2 where id=$1",[id(coach),{role:"coach"}]);
    await db.query('delete from auth.sessions where id=$1',[id(coach+10)]);
    assert.equal(await state(coach),null);
    await db.query('insert into auth.sessions(id,user_id) values($1,$2)',[id(coach+10),id(coach)]);
    assert.equal(await state(coach),'referral_required');
    await db.query("update public.client_program_assignments set status='inactive' where coach_id=$1",[id(coach)]);
    assert.equal(await state(coach),null);
    await db.query("update public.client_program_assignments set status='active' where coach_id=$1",[id(coach)]);
    assert.equal(await state(coach),'referral_required');
    await db.query('delete from public.client_program_assignments where coach_id=$1',[id(coach)]);
    assert.equal(await state(coach),null);
    assert.equal((await grant(a,coach,false))[0].changed,true);
    assert.equal((await grant(a,coach,false))[0].changed,false);
    await db.query('insert into public.client_program_assignments(client_id,coach_id) values($1,$2)',[id(a),id(coach)]);
    assert.equal(await state(coach),null);
    const audit = await db.query("select coach_id,action from public.client_health_consent_events where purpose='coach_health_sharing' order by recorded_at");
    assert.deepEqual(audit.rows,[{coach_id:id(coach),action:'accepted'},{coach_id:id(coach),action:'withdrawn'}]);
    console.log('Synthetic PostgreSQL screening, permissions, session, and rollback tests passed.');
  } finally {
    await db.close();
  }
}

test().catch(error => { console.error(error); process.exitCode = 1; });
