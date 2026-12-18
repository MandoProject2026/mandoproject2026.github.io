(() => {
  'use strict';
  // EINSTELLUNGEN: vor Freigabe mit den echten Medien ergänzen.
  const config = {
    premiere: '2026-12-25T00:00:00+01:00', // vorläufige Uhrzeit, Deutschland
    trailer: '/heimkind/trailer.mp4', // z. B. '/heimkind/trailer.mp4' (selbst erstellter Kurztrailer)
    poster: '/heimkind/cover.jpg', // z. B. '/heimkind/cover.jpg' (eigenes Filmstandbild)
    youtubeId: '', // 11 Zeichen aus dem bestätigten YouTube-Link
    page: '/heimkind/'
  };
  const release = Date.parse(config.premiere);
  const fullVideoURL = /^[A-Za-z0-9_-]{11}$/.test(config.youtubeId) ? 'https://www.youtube.com/watch?v='+config.youtubeId : '';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mediaTemplate = () => `<div class="hk-media"><div class="hk-fallback">„Ich schäme mich nicht, ein Heimkind zu sein.“<small>Trailer ${config.trailer ? '· Ein Heimkind zu sein' : 'folgt'}</small></div><img class="hk-poster" alt="Filmstandbild: Ein Heimkind zu sein" hidden><video muted playsinline loop preload="none" hidden aria-label="Trailer: Ein Heimkind zu sein"></video><div class="hk-overlay"><button class="hk-button hk-play" type="button" hidden>▶ Trailer</button><button class="hk-button hk-sound" type="button" hidden>Ton einschalten</button></div></div>`;
  const countTemplate = () => `<p class="hk-release hk-muted">Premiere am 25. Dezember 2026</p><div class="hk-countdown" role="group" aria-label="Zeit bis zur Premiere">${['Tage','Stunden','Minuten','Sekunden'].map((x,i)=>`<div class="hk-time"><strong data-hk-time="${i}">–</strong><span>${x}</span></div>`).join('')}</div>`;
  const featureTemplate = () => `<div class="hk-panel">${mediaTemplate()}<div><p class="hk-eyebrow">Mando Project · Fiesta Records</p><h2 id="hk-title">Ein Heimkind zu sein</h2><p class="hk-quote">Ein Lied für alle, die ohne ihre Eltern aufwachsen mussten.</p>${countTemplate()}<div style="border-top:1px solid #6c522d;padding-top:13px;margin-top:12px"><p class="hk-eyebrow">Aktuell in der DDP-Schlager-Promotion</p><p style="font-size:14px;color:#ddd5c5">Die neue Single wird DJs vorgestellt.</p></div><div class="hk-actions"><a class="hk-button hk-primary" href="${config.page}">Zum Musikvideo &amp; zur Geschichte</a></div></div></div>`;
  const storyTemplate = () => `<p class="hk-eyebrow">Mando Project · Das neue Musikvideo</p><h1>Ein Heimkind zu sein</h1><p class="hk-quote">„Ich schäme mich nicht, ein Heimkind zu sein.“</p>${countTemplate()}${mediaTemplate()}<div class="hk-actions"><button class="hk-button hk-primary hk-full" type="button" hidden>▶ Musikvideo auf dieser Seite laden</button><a class="hk-button hk-youtube" target="_blank" rel="noopener noreferrer" hidden>Auf YouTube ansehen</a><button type="button" class="hk-button hk-share">Projekt teilen</button></div><p class="hk-muted hk-video-note">Das offizielle Video folgt zur Premiere.</p><p class="hk-share-status" role="status"></p><article class="hk-story"><p class="hk-eyebrow">Meine Geschichte</p><h2>Für alle ehemaligen Heimkinder</h2><p>Ich singe nicht nur über Heimkinder. Ich war selbst eines. Mit diesem Lied möchte ich all jenen eine Stimme geben, die einen Teil ihrer Kindheit ohne ihre Eltern verbracht haben.</p><p>Jede Heimgeschichte ist anders. Manche erinnern sich an schöne Momente, andere an Einsamkeit und schwere Erfahrungen. Dieses Musikvideo soll Raum für all diese Erinnerungen schaffen – und Mut machen, den eigenen Weg zu gehen.</p><p>Ein Lied über Vergangenheit, Würde und Hoffnung.</p><p><strong>Mando Project</strong></p><a class="hk-button" href="/musik.html">Weitere Songs entdecken</a></article>`;
  const page = document.querySelector('[data-hk-page]');
  const hero = document.querySelector('.hero');
  const main = document.querySelector('main');
  if (page) { page.classList.add('hk-page'); page.innerHTML=storyTemplate(); }
  else if ((hero||main) && !document.querySelector('.hk-feature') && !document.querySelector('#demnaechst')) { const section=document.createElement('section');section.className='hk-feature';section.setAttribute('aria-labelledby','hk-title');section.innerHTML=featureTemplate();if(hero)hero.before(section);else main.prepend(section); const next=document.createElement('section');next.className='hk-next';next.innerHTML='<p style="letter-spacing:.13em;font-size:12px">AUSBLICK 2027</p><h3>Ich geh meinen Weg</h3><p>Die musikalische Fortsetzung von „Ein Heimkind zu sein“.</p><a href="/musik.html#demnaechst">Kommende Songs</a>';section.after(next);const greeting=document.createElement('aside');greeting.className='hk-greeting';greeting.innerHTML='<strong>Einen guten Rutsch und ein frohes neues Jahr 2027 wünscht Mando Project!</strong>';section.before(greeting); }
  const nav = document.querySelector('header nav');
  if(nav && !nav.querySelector('.hk-nav-link')) { const a=document.createElement('a');a.className='hk-nav-link';a.href=config.page;a.textContent='Ein Heimkind zu sein';nav.append(a); }
  const upcoming = document.querySelector('#demnaechst');
  const published = document.querySelector('#mando-project');
  if((upcoming||published) && !document.querySelector('[data-hk-song]')) { const a=document.createElement('p');a.setAttribute('data-hk-song','');a.className='hk-page';a.style.padding='10px 0';const target=document.createElement('a');target.className='hk-button';target.href=config.page;target.textContent='Ein Heimkind zu sein · 25.12.2026';a.append(target);const anchor=(Date.now()>=release&&published)||upcoming||published;anchor.insertBefore(a,anchor.querySelector('h2')?.nextSibling||null); }
  const roots = document.querySelectorAll('.hk-feature,.hk-page');
  for(const root of roots){
    const media=root.querySelector('.hk-media'); if(!media)continue;
    const video=media.querySelector('video'),poster=media.querySelector('img'),fallback=media.querySelector('.hk-fallback'),play=media.querySelector('.hk-play'),sound=media.querySelector('.hk-sound');
    if(config.poster){poster.src=config.poster;poster.onload=()=>{poster.hidden=false;fallback.hidden=true};}
    if(config.trailer){video.src=config.trailer;video.muted=true;video.hidden=false;video.preload='metadata';play.hidden=false;sound.hidden=false;
      const tryPlay=()=>video.play().catch(()=>{play.textContent='▶ Trailer starten'});
      video.addEventListener('playing',()=>{play.textContent='⏸ Pause';poster.hidden=true;fallback.hidden=true});
      video.addEventListener('pause',()=>{play.textContent='▶ Trailer starten'});
      video.addEventListener('error',()=>{video.hidden=true;play.hidden=true;sound.hidden=true;if(poster.hidden)fallback.hidden=false});
      play.addEventListener('click',()=>video.paused?tryPlay():video.pause());
      sound.addEventListener('click',()=>{video.muted=!video.muted;sound.textContent=video.muted?'Ton einschalten':'Ton ausschalten';if(video.paused)tryPlay()});
      if(!reduceMotion)tryPlay();
    }
  }
  const full = page?.querySelector('.hk-full'), youtube = page?.querySelector('.hk-youtube'), note = page?.querySelector('.hk-video-note');
  if(full) full.addEventListener('click',()=>{if(!fullVideoURL||Date.now()<release)return;const m=page.querySelector('.hk-media');m.querySelector('video')?.pause();const player=document.createElement('iframe');player.title='Ein Heimkind zu sein – offizielles Musikvideo';player.src='https://www.youtube-nocookie.com/embed/'+config.youtubeId+'?autoplay=1';player.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';player.allowFullscreen=true;m.classList.add('hk-wide-player');m.replaceChildren(player);full.hidden=true;if(note)note.textContent='Das Musikvideo wird von YouTube geladen.';});
  page?.querySelector('.hk-share')?.addEventListener('click',async()=>{const status=page.querySelector('.hk-share-status');const url='https://mando-project.de/heimkind/';try{if(navigator.share){await navigator.share({title:'Ein Heimkind zu sein – Mando Project',url});}else if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(url);status.textContent='Link kopiert.';}else{status.textContent=url;}}catch(e){if(e.name!=='AbortError')status.textContent=url;}});
  const tick=()=>{const remaining=Math.max(0,Math.floor((release-Date.now()+999)/1000));const values=[Math.floor(remaining/86400),Math.floor(remaining%86400/3600),Math.floor(remaining%3600/60),remaining%60];
    document.querySelectorAll('[data-hk-time]').forEach(x=>x.textContent=String(values[Number(x.dataset.hkTime)]).padStart(2,'0'));
    if(remaining===0){document.querySelectorAll('.hk-countdown').forEach(x=>x.hidden=true);document.querySelectorAll('.hk-release').forEach(x=>x.textContent=fullVideoURL?'Das offizielle Musikvideo ist da.':'Premiere: 25. Dezember 2026');if(fullVideoURL){if(full&&!page.querySelector('iframe'))full.hidden=false;if(youtube){youtube.href=fullVideoURL;youtube.hidden=false;}if(note&&!page.querySelector('iframe'))note.textContent='Beim Laden des Videos wird eine Verbindung zu YouTube hergestellt.';}else if(note)note.textContent='Der Videolink wird ergänzt, sobald er verfügbar ist.';return false;}return true;};
  if(tick()){const timer=setInterval(()=>{if(!tick())clearInterval(timer)},1000);}
})();
