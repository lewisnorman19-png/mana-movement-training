// Run with playwright-core@1.58.2 on NODE_PATH and Chromium installed.
const { chromium } = require('playwright-core');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
(async () => {
 const root = path.resolve(__dirname, '..');
 const server = http.createServer((req,res)=>{
  const url = new URL(req.url,'http://localhost');
  const file = path.join(root,url.pathname === '/' ? 'index.html' : url.pathname);
  if (!file.startsWith(root + path.sep) || url.pathname.startsWith('/.')) {
   res.writeHead(404).end();
   return;
  }
  const stream = fs.createReadStream(file);
  stream.on('error',()=>{res.statusCode=404;res.end();});
  if (file.endsWith('.html')) res.setHeader('Content-Type','text/html');
  if (file.endsWith('.js')) res.setHeader('Content-Type','application/javascript');
  stream.pipe(res);
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser;
 try {
  browser=await chromium.launch({executablePath:process.env.MANA_CHROMIUM || '/usr/bin/chromium',args:['--no-sandbox']});
  for (const viewport of [{width:390,height:844},{width:1440,height:900}]) {
   const page=await browser.newPage({viewport});
   const errors=[];
   await page.route('**/*', route => {
    const url = route.request().url();
    if (url.startsWith('http://127.0.0.1:')) return route.continue();
    if (url.includes('/@supabase/supabase-js')) return route.fulfill({contentType:'application/javascript',body:`
      window.testUser = {id:'synthetic-a', email:'a@example.test'};
      const results = {data:[], error:null};
      window.testCalls = [];
      window.testSaveError = false;
      window.testSignOutCount = 0;
      window.testAuthListeners = [];
      const builder = new Proxy({}, {get(target,key) {
        if(key === 'then') return resolve=>resolve(results);
        if(key === 'maybeSingle') return async()=>({ data: null });
        if(key === 'insert' || key === 'upsert') return async row=>{
          window.testCalls.push({method:key,row});
          return {error:window.testSaveError && row.details ? new Error('Synthetic save failure') : null};
        };
        return ()=>builder;
      }});
      window.supabase = { createClient: () => ({
        auth: {
          getUser: async () => ({data:{user:window.testUser}}),
          getSession: async () => ({data:{session:null}}),
          onAuthStateChange: listener => {
            window.testAuthListeners.push(listener);
            return {data:{subscription:{unsubscribe(){}}}};
          },
          signOut: async () => {
            window.testSignOutCount++;
            await new Promise(resolve => setTimeout(resolve, 500));
            for (const listener of window.testAuthListeners) listener('SIGNED_OUT',null);
            return {error:null};
          }
        },
        from: ()=>builder,
        storage: {from: () => ({
          upload: async (path,file) => {
            window.testCalls.push({method:'upload',path,type:file.type});
            return {error:null};
          },
          remove: async () => ({error:null})
        })}
      }) };
    `});
    return route.abort();
   });
   page.on('pageerror',err=>errors.push(err.message));
   await page.goto('http://127.0.0.1:'+server.address().port);
   const assert = require('node:assert/strict');
   const signedOut = page.locator('#authView');
   await signedOut.waitFor({state:'visible'});
   await signedOut.getByRole('button',{name:'Log in',exact:true}).waitFor();
   assert.equal(await signedOut.getByRole('button',{name:/^(Client|Coach)$/}).count(),0);
   assert.equal(await signedOut.getByText(/MANA 28 is your first program/).count(),0);
   await signedOut.locator('#forgotPasswordBtn').waitFor({timeout:5000});
   const loginCard = signedOut.locator('#manaLoginCard');
   assert.deepEqual(await loginCard.evaluate(el => ({
     border:getComputedStyle(el).borderTopWidth,
     shadow:getComputedStyle(el).boxShadow
   })),{border:'0px',shadow:'none'});
   const openedWithMenu = await page.evaluate(() => {
    window.showClientProfileView();
    const menu = document.getElementById('manaProfileMenu105075');
    return Boolean(menu?.getClientRects().length) &&
      document.getElementById('clientProfileView').classList.contains('hide');
   });
   require('node:assert/strict').equal(openedWithMenu, true);
   const menu = page.locator('#manaProfileMenu105075');
   await menu.waitFor({timeout:7000});
   assert.equal(await menu.getByRole('button').count(),8);
   const brand = page.locator('#manaProfileBrand104000 .mana-profile-brand-name');
   assert.equal(await brand.evaluate(el=>getComputedStyle(el).webkitTextFillColor),'rgb(255, 255, 255)');
   assert.equal(await brand.locator('span').evaluate(el=>getComputedStyle(el).webkitTextFillColor),'rgb(255, 121, 39)');
   const saveBackground = await page.locator('#manaProfileSave').evaluate(el=>({
     color:getComputedStyle(el).backgroundColor,
     image:getComputedStyle(el).backgroundImage
   }));
   assert.deepEqual(saveBackground,{color:'rgb(255, 121, 39)',image:'none'});
   const header = page.locator('#manaProfileScreen .mana-profile-head');
   assert.equal(await header.innerText().then(text => text.match(/profile/gi)?.length),1);
   await header.getByRole('heading',{name:'Profile',exact:true}).waitFor();
   const close = header.getByRole('button',{name:'Home',exact:true});
   assert.equal(await page.locator('#manaProfileScreen').getByRole('button',{name:'Home',exact:true}).count(),1);
   const bounds = await close.boundingBox();
   assert.ok(bounds && bounds.width >= 44 && bounds.height >= 44);
   assert.equal(await close.evaluate(el => getComputedStyle(el).fontSize),'13px');
   const screen = page.locator('#manaProfileScreen');
   assert.equal(await screen.evaluate(el => getComputedStyle(el).overflowX),'hidden');
   assert.equal(await screen.evaluate(el => getComputedStyle(el).overscrollBehavior),'none');
   assert.equal(await screen.evaluate(el => el.scrollWidth),await screen.evaluate(el => el.clientWidth));
   if (viewport.width === 390) {
    assert.ok(await screen.evaluate(el => el.scrollHeight > el.clientHeight));
    await screen.evaluate(el => { el.scrollTop = 100; });
    assert.equal(await screen.evaluate(el => el.scrollTop),100);
    await screen.evaluate(el => { el.scrollTop = 0; });
   }


   const back = page.locator('#manaProfileMenuBack105075');
   for (let i=0; i<8; i++) {
    const button = menu.getByRole('button').nth(i);
    await button.click();
    assert.equal(await back.evaluate(el=>el===document.activeElement),true);
    await back.click();
    assert.equal(await button.evaluate(el=>el===document.activeElement),true);
   }
   await menu.getByRole('button',{name:/personal details/i}).click();
   await page.waitForFunction(()=>document.querySelector('#me-account-email')?.value === 'a@example.test');
   if (viewport.width === 390) {
    const date = page.locator('#me-dob');
    const dateDisplay = page.locator('.mana-dob-display-105032');
    await dateDisplay.waitFor();
    // If the phone's visual date box is missing, the native input must still be visible.
    await dateDisplay.evaluate(el=>el.remove());
    assert.equal(await date.evaluate(el=>getComputedStyle(el).opacity),'1');
    await page.evaluate(() => window.openManaProfile());
    await menu.getByRole('button',{name:/personal details/i}).click();
    await dateDisplay.waitFor();
    assert.equal(await dateDisplay.count(),1);
   }
   await page.locator('#me-dob').fill('1990-01-01');
   if (viewport.width === 390) {
    assert.equal(await page.locator('.mana-dob-text-105032').textContent(),'01/01/1990');
   }
   assert.equal(await page.locator('#manaProfileAge').inputValue(),String(new Date().getFullYear()-1990));
   await back.click();
   await menu.getByRole('button',{name:/progression photos/i}).click();
   const photo = page.locator('#me-file-baseline-front');
   const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jC1cAAAAASUVORK5CYII=', 'base64');
   await photo.setInputFiles({name:'synthetic.png',mimeType:'image/png',buffer:png});
   const save = page.locator('#manaProfileSave');
   await page.evaluate(()=>{ window.testSaveError=true; });
   await save.evaluate(el=>el.click());
   await page.waitForFunction(()=>document.querySelector('#manaExtendedStatus104901')?.textContent.includes('Synthetic save failure'));
   await page.evaluate(()=>{ window.testSaveError=false; });
   await save.evaluate(el=>el.click());
   await page.waitForFunction(()=>document.querySelector('#manaExtendedStatus104901')?.textContent.includes('photographs saved'));
   assert.equal(await page.evaluate(()=>window.testCalls.some(call=>call.method==='upload' && call.path.startsWith('synthetic-a/'))),true);
   assert.equal(await photo.inputValue(),'');
   await photo.setInputFiles({name:'unsaved.png',mimeType:'image/png',buffer:png});
   await page.locator('#manaProfileClose').evaluate(el=>el.click());
   await page.evaluate(() => {window.testUser = {id:'synthetic-b',email:'b@example.test'};window.openManaProfile();});
   await page.waitForFunction(()=>document.querySelector('#me-account-email')?.value === 'b@example.test' && !document.querySelector('#me-dob')?.value);
   assert.equal(await photo.inputValue(),'');
   assert.equal(await page.locator('#me-preview-baseline-front img').count(),0);
   await menu.getByRole('button',{name:/personal details/i}).click();
   await save.evaluate(el=>{
     el.textContent='SAVE & CONTINUE →';
     window.dispatchEvent(new CustomEvent('mana:profile-review-open'));
   });
   await menu.waitFor({state:'visible'});
   assert.equal(await back.isVisible(),false);
   assert.equal(await page.locator('#me-dob').isVisible(),false);
   assert.equal(await save.textContent(),'SAVE & CONTINUE →');
   await save.evaluate(el=>{el.textContent='Save Profile';});
   await page.locator('#manaProfileClose').evaluate(el=>el.click());
   await page.evaluate(() => {
    const view = document.getElementById('coachClientDetailView');
    view.classList.remove('hide');
    view.hidden = false;
    const button = document.createElement('button');
    button.className = 'client-open';
    button.dataset.clientId = 'synthetic-a';
    button.dataset.clientName = 'Synthetic Client';
    // Exercise the coach profile renderer independently of workspace sign-in.
    document.addEventListener('click', event => {
      if (event.target === button) event.stopImmediatePropagation();
    }, {once:true});
    document.body.append(button);
    button.click();
    button.remove();
   });
   const coach = page.locator('#manaCoachProfile104950');
   await coach.getByText('Development preview — screening not connected').waitFor({state:'attached'});
   assert.equal(await coach.locator('h2').textContent(),'Synthetic Client');
   console.log(viewport.width, 'profile sections, focus, DOB, save, photo, account switch, continuation and coach layouts', errors);
   if(errors.length) process.exitCode=1;
   await page.evaluate(() => window.openManaOnboardingStep1());
   const onboarding = page.locator('#manaV968Step1Hero');
   await onboarding.getByRole('heading',{name:'Complete your profile'}).waitFor();
   assert.equal(await onboarding.getByText('MANA MOVEMENT',{exact:true}).count(),0);
   await brand.waitFor();
   assert.equal(await onboarding.evaluate(el =>
     Boolean(document.getElementById('manaProfileBrand104000').compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)), true);
   assert.match(await save.textContent(),/SAVE PROFILE & CONTINUE/);
   assert.deepEqual(await save.evaluate(el => ({
     color:getComputedStyle(el).backgroundColor, image:getComputedStyle(el).backgroundImage
   })),{color:'rgb(255, 121, 39)',image:'none'});
   await page.evaluate(() => {
     document.getElementById('manaProfileScreen').classList.remove('open');
     window.openManaIntroduction();
     document.getElementById('manaV81Enter').click();
   });
   await onboarding.waitFor();
   await page.evaluate(() => window.dispatchEvent(new CustomEvent('mana:profile-synced')));
   await page.waitForTimeout(250);
   assert.equal(await page.locator('#manaProfileScreen').isVisible(), true);

   await page.evaluate(() => {
     document.getElementById('manaProfileScreen').classList.remove('open');
     localStorage.setItem('mana-onboarding-complete-v9683','1');
     localStorage.removeItem('mana-onboarding-active-v9683');
     sessionStorage.removeItem('mana-v987-explicit-login-pending');
     window.openManaIntroduction();
     document.getElementById('manaV81Enter').click();
   });
   await page.waitForFunction(() => sessionStorage.getItem('mana-v987-profile-gate-open') === '1');
   await page.waitForTimeout(250);
   assert.equal(await page.locator('#manaProfileScreen').isVisible(), true);

   const home = page.locator('#manaV80Home');
   await page.evaluate(() => {
     currentUser = window.testUser;
     mode = 'client';
     document.getElementById('authView').classList.add('hide');
     document.getElementById('coachClientDetailView').classList.add('hide');
     document.getElementById('manaV80Home').style.display = 'none';
   });
   await close.click();
   await screen.waitFor({state:'hidden'});
   await home.locator('#manaV80Strength').waitFor({state:'visible'});
   assert.equal(await page.evaluate(() =>
     sessionStorage.getItem('mana-v987-profile-gate-open')), null);
   assert.equal(await home.isVisible(),true);

   await page.evaluate(() => {
     localStorage.removeItem('mana-onboarding-complete-v9683');
     window.openManaOnboardingStep1();
   });
   await onboarding.waitFor();
   assert.equal(await screen.getByRole('button',{name:'Home',exact:true}).count(),1);
   await close.click();
   await screen.waitFor({state:'hidden'});
   await home.locator('#manaV80Strength').waitFor({state:'visible'});

   assert.equal(await page.evaluate(() =>
     localStorage.getItem('mana-onboarding-active-v9683')), '1');
   await home.locator('#manaV80ProfileBtn').click();
   await screen.waitFor();
   assert.equal(await onboarding.count(),0);
   assert.match(await save.textContent(),/^SAVE PROFILE$/);
   await close.click();
   await screen.waitFor({state:'hidden'});

   // Exercise onboarding save with cloud-filled names and an empty legacy name.
   await page.evaluate(async () => {
     await window.manaSyncProfile();
     window.openManaOnboardingStep1();
   });
   await onboarding.waitFor();
   await page.waitForFunction(() => document.querySelector('#me-account-email')?.value === 'b@example.test');
   await page.evaluate(() => {
     document.getElementById('me-first_name').value = 'Fixture';
     document.getElementById('me-last_name').value = 'Client';
     document.getElementById('manaProfileName').value = '';
     document.getElementById('manaProfileAge').value = '30';
     document.getElementById('manaProfileHeight').value = '172';
     document.getElementById('manaProfileWeight').value = '69.5';
     for (const id of ['Gender','Goal','Days','Experience','Equipment','FuelGoal']) {
       const select = document.getElementById('manaProfile'+id);
       select.value = [...select.options].filter(option=>option.value).at(-1).value;
     }
   });
   const expectedGoals = await page.evaluate(() => ({
     goal:document.getElementById('manaProfileGoal').value,
     fuelGoal:document.getElementById('manaProfileFuelGoal').value
   }));
   await save.evaluate(el=>el.click());
   await page.waitForFunction(() => window.testCalls.some(({row}) =>
     row?.user_id === 'synthetic-b' && row.name === 'Fixture Client' &&
     row.height_cm === 172 && row.weight_kg === 69.5));
   const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('mana-profile-v67')));
   assert.equal(saved.goal,expectedGoals.goal);
   assert.equal(saved.fuelGoal,expectedGoals.fuelGoal);
   await screen.waitFor({state:'hidden'});
   await page.evaluate(()=>window.openManaProfile());
   await menu.getByRole('button',{name:/personal details/i}).click();
   assert.equal(await page.locator('#manaProfileHeight').inputValue(),'172');
   assert.equal(await page.locator('#manaProfileWeight').inputValue(),'69.5');

   await back.click();
   await menu.getByRole('button',{name:'Nutrition Goals',exact:false}).click();
   const activity = screen.getByLabel('Daily activity outside workouts');
   await activity.waitFor();
   assert.equal(await screen.locator('#manaV10162DailyActivity').count(),0);
   const calories = screen.locator('#manaProfileFuelCalories');
   await activity.selectOption('sedentary');
   const sedentaryCalories = await calories.innerText();
   await activity.selectOption('very_active');
   assert.notEqual(await calories.innerText(),sedentaryCalories);
   await activity.selectOption('');
   await back.click();
   await menu.getByRole('button',{name:'Nutrition Goals',exact:false}).click();
   assert.equal(await activity.inputValue(),'');
   assert.equal(await page.evaluate(() => window.normalizeManaDailyActivity('physicalJob')),'very_active');

   const immediateLogout = await page.evaluate(() => {
     document.getElementById('authView').classList.add('hide');
     const logout = document.createElement('button');
     logout.id = 'coachLogoutButton';
     // Rename the hidden legacy control so this fixture simulates a replaced button.
     document.getElementById(logout.id).removeAttribute('id');
     document.body.append(logout);
     logout.onclick = () => { throw Error('Stale logout handler executed'); };
     logout.click();
     for (const callback of window.testAuthListeners) callback('TOKEN_REFRESHED',{user:window.testUser});
     return window.isManaSigningOut() &&
       !document.getElementById('authView').classList.contains('hide') &&
       !document.getElementById('manaProfileScreen').classList.contains('open');
   });
   assert.equal(immediateLogout,true);
   await page.locator('#authView').waitFor({timeout:1500});
   await page.waitForFunction(() => window.testSignOutCount === 1 && !window.isManaSigningOut());
   assert.equal(await page.locator('#authView').isVisible(),true);
   assert.equal(await page.locator('#manaV97CoachLogout').isVisible(),false);
   assert.equal(await page.locator('#manaProfileScreen').isVisible(),false);
   assert.equal(await page.evaluate(() => window.testSignOutCount),1);
   assert.deepEqual(errors,[]);
   await page.close();
  }
 } finally { await browser?.close();server.close(); }
})().catch(err=>{console.error(err);process.exitCode=1;});
