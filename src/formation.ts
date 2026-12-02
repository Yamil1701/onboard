import type {Language} from './copy';
import napParagraphs from './jornada-nap.json';
import fosDownload from './fos-download.json';

export type FormationContent='jornada'|'cintas';
type Poster=(parent:HTMLElement,path:string,caption:string)=>void;
const materials=`${import.meta.env.BASE_URL}materiales/`;
export const jornadaVideo='https://drive.google.com/file/d/1kwpPQ_2PjsSsmWuRXwWHTx0Ecq-KaKJB/view';

export function renderFormation(content:FormationContent,language:Language,poster:Poster){
  const text=(ar:string,fr:string)=>language==='ar'?ar:fr;
  const node=<K extends keyof HTMLElementTagNameMap>(tag:K,value:string,className='')=>{
    const element=document.createElement(tag);element.textContent=value;if(className)element.className=className;return element;
  };
  const article=node('article','','secondary-document formation-document');article.lang=language==='ar'?'es':'fr';
  const paragraph=(parent:HTMLElement,ar:string,fr:string)=>parent.append(node('p',text(ar,fr)));
  const source=(parent:HTMLElement,path:string,label:string)=>{
    const link=node('a',label,'secondary-source');link.href=materials+path;link.download=path.split('/').at(-1)!;parent.append(link);
  };
  if(content==='cintas'){
    article.append(node('p','IES N.º 6007 «Profesora Raquel Apaza» · Salta, 2026','secondary-byline'));
    article.append(node('h3',text('Proyecto institucional de cintas identificadoras','Projet institutionnel de cordons d’identification')));
    article.append(node('p',text('Autora: Cyntia Valeria Rico · 4.º año del Profesorado de Francés','Autrice : Cyntia Valeria Rico · 4e année du professorat de français'),'formation-credit'));
    paragraph(article,'La propuesta busca dar una identificación común a los estudiantes del instituto durante las prácticas y observaciones docentes, jornadas, congresos y otras actividades de representación institucional.','La proposition vise à donner une identification commune aux étudiants de l’institut pendant les stages, les observations de classe, les journées d’étude, les congrès et les autres activités de représentation institutionnelle.');
    paragraph(article,'Las cintas combinan el rojo institucional con referencias a las lenguas y carreras del instituto. El diseño incluye un mosquetón y un porta credencial, y busca fortalecer el sentido de pertenencia y facilitar el reconocimiento de los estudiantes fuera de la institución.','Les cordons associent le rouge institutionnel à des références aux langues et aux formations de l’institut. Le modèle comprend un mousqueton et un porte-badge. Il vise à renforcer le sentiment d’appartenance et à faciliter l’identification des étudiants à l’extérieur de l’établissement.');
    poster(article,'cintas/disenos-cintas.jpg',text('Diseños de las cintas identificadoras incluidos en el proyecto de Cyntia Valeria Rico','Modèles de cordons d’identification inclus dans le projet de Cyntia Valeria Rico'));
    return article;
  }

  article.append(node('p',text('San Miguel de Tucumán · Octubre de 2026','San Miguel de Tucumán · Octobre 2026'),'secondary-byline'));
  article.append(node('h3',text('I Jornada Nacional de Estudiantes de Francés','I Journée nationale des étudiants de français')));
  paragraph(article,'Trabajos compartidos en la jornada y registro audiovisual del encuentro.','Travaux présentés lors de la journée et enregistrement vidéo de la rencontre.');

  const nap=node('section','','formation-work');
  nap.append(node('h4',text('Los NAP y la enseñanza del francés en la escuela primaria','Les NAP et l’enseignement du français à l’école primaire')));
  nap.append(node('p','Cyntia Valeria Rico · Esteban Jara Vargas · Francisco Burgos','formation-credit'));
  paragraph(nap,'El trabajo reflexiona sobre los Núcleos de Aprendizajes Prioritarios en Lenguas Extranjeras. Propone un acercamiento al francés desde el juego, la comunicación y la apertura a otras lenguas y culturas, con atención al contexto de Salta.','Le travail porte sur les Noyaux d’Apprentissages Prioritaires en langues étrangères. Il propose une initiation au français par le jeu, la communication et l’ouverture à d’autres langues et cultures, en tenant compte du contexte de Salta.');
  const full=node('details','','formation-details');
  full.append(node('summary',text('Leer el trabajo completo · En francés','Lire le travail complet · En français')));
  const originalText=node('div','','formation-original');originalText.lang='fr';
  for(const line of napParagraphs){
    const heading=/^[1-6]\. |^Développement \/ processus|^Résultat observable/.test(line);
    originalText.append(node(heading?'h5':'p',line));
  }
  full.append(originalText);nap.append(full);
  source(nap,'jornada-tucuman/Trabajo_NAP.docx',text('Descargar el trabajo original (Word)','Télécharger le travail original (Word)'));
  article.append(nap);

  const fos=node('section','','formation-work');
  fos.append(node('h4','Didactique et méthodologie du FOS'));
  fos.append(node('p','Verónica Estrada · Luis Rojas','formation-credit'));
  paragraph(fos,'Francés con objetivos específicos aplicado al turismo, la hotelería y la gastronomía. La presentación recorre el análisis de necesidades, los recursos auténticos y las tareas profesionales que orientan la enseñanza.','Français sur objectifs spécifiques appliqué au tourisme, à l’hôtellerie et à la gastronomie. La présentation aborde l’analyse des besoins, les documents authentiques et les tâches professionnelles qui orientent l’enseignement.');
  const deck=node('details','','formation-details');deck.append(node('summary',text('Ver la presentación · 10 diapositivas','Voir la présentation · 10 diapositives')));
  paragraph(deck,'Versión de lectura adaptada a la web. El PowerPoint original conserva el diseño y los videos de la presentación.','Version de lecture adaptée au web. Le PowerPoint original conserve la mise en page et les vidéos de la présentation.');
  const slides=node('div','','formation-slides');slides.lang='fr';
  const slide=(number:number,title:string,lines:string[])=>{
    const section=node('section','','formation-slide');section.append(node('p',`${text('Diapositiva','Diapositive')} ${number} / 10`,'secondary-byline'),node('h5',title));
    for(const line of lines)section.append(node('p',line));slides.append(section);return section;
  };
  slide(1,'Didactique et méthodologie du FOS',[
    'Français sur objectifs spécifiques : tourisme, hôtellerie et gastronomie.',
    'Professeures : Nancy Flores et Mariela Quiroga. Étudiants : Verónica Estrada et Luis Rojas. Octobre 2026.',
  ]);
  slide(2,'Concept clé et domaines d’application',[
    'On n’apprend pas tout le français, mais le français nécessaire pour atteindre un objectif professionnel ou universitaire précis.',
    'Hôtellerie et tourisme : accueil des clients francophones, gestion des réservations et des arrivées et départs, recommandations touristiques et réclamations.',
    'Cuisine et restauration : présentation de menus et cartes, compréhension de recettes et consignes, respect des normes d’hygiène et de sécurité.',
    'Autres domaines : médecine, santé, commerce, affaires, droit, sciences, recherche, éducation et informatique.',
  ]);
  const imageSlides=[
    ['Identification et analyse des besoins','1re étape : identification du domaine de spécialité. 2e étape : analyse des besoins langagiers et détermination des situations de communication.'],
    ['Actes de communication et contenus','3e étape : définition des actes de communication. 4e étape : définition des contenus linguistiques et socioculturels.'],
    ['Projet pédagogique et ressources','5e étape : définition d’un projet pédagogique. 6e étape : critères de sélection des ressources didactiques ou des documents authentiques.'],
    ['Méthodologies et évaluation','7e étape : méthodologies adaptées et formes d’enseignement-apprentissage. 8e étape : spécificités de l’évaluation en FOS.'],
    ['Formation au français pour le tourisme et l’hôtellerie','Échanges interculturels, accueil de qualité et communication efficace. Compétences linguistiques et interculturelles, service client et maîtrise des situations professionnelles. Objectifs : communication, accueil et insertion professionnelle.'],
  ];
  imageSlides.forEach(([title,description],i)=>{
    const section=slide(i+3,title,[]);poster(section,`jornada-tucuman/fos-${i+3}.jpg`,description);
  });
  slide(8,'Fondement et méthodologie',[
    'Tâches authentiques : simulations d’accueil, gestion de dossiers et appels. Pratique orale prioritaire : jeux de rôle en binômes et études de cas pratiques. Supports réels : e-mails de confirmation, brochures, cartes et contrats.',
    'Codes socioculturels : formules de politesse de l’hôtellerie. Compréhension des attentes et prévention des malentendus interculturels. Valorisation du plurilinguisme sur le marché du travail.',
    'FOS appliqué à la gastronomie : analyse des besoins professionnels, contextualisation des apprentissages, lexique spécialisé, actes de parole professionnels, documents authentiques, quatre compétences langagières, approche communicative et actionnelle, évaluation des compétences professionnelles.',
  ]);
  slide(9,'Résultats attendus',[
    'Renforcement des compétences de communication : communication fluide et efficace, à l’écrit et à l’oral, au restaurant, à l’hôtel ou en agence.',
    'Insertion professionnelle : préparation aux exigences réelles des entreprises internationales. Qualité du service : valorisation de l’image de l’établissement par un accueil francophone de qualité.',
    'À la fin de la formation, les apprenants doivent pouvoir mobiliser leurs compétences linguistiques et professionnelles pour interagir efficacement dans un contexte gastronomique francophone.',
  ]);
  const testimonies=slide(10,'Témoignages d’étudiants en tourisme',[]);
  // These are the exact three clips embedded in the supplied PPTX, already optimized for the site.
  const clips=node('div','','formation-clips');
  for(const id of [1,3,4]){
    const video=document.createElement('video');video.controls=true;video.playsInline=true;video.preload='none';video.width=360;video.height=640;
    video.src=materials+`testimonios/testimonio-${id}.mp4`;video.poster=materials+`testimonios/testimonio-${id}.jpg`;
    video.setAttribute('aria-label',text(`Testimonio incluido en la presentación ${clips.children.length+1}`,`Témoignage inclus dans la présentation ${clips.children.length+1}`));
    video.muted=document.querySelector('#sound-toggle')?.getAttribute('aria-pressed')==='true';clips.append(video);
  }
  testimonies.append(clips);deck.append(slides);fos.append(deck);
  const downloadLabel=text('Descargar la presentación original (PowerPoint · 28 MB)','Télécharger la présentation originale (PowerPoint · 28 Mo)');
  const download=node('button',downloadLabel,'secondary-source');download.type='button';
  const downloadStatus=node('p','','formation-download-status');downloadStatus.setAttribute('role','status');downloadStatus.hidden=true;
  download.addEventListener('click',async()=>{
    if(download.disabled)return;
    download.disabled=true;download.setAttribute('aria-busy','true');downloadStatus.hidden=false;
    downloadStatus.textContent=text('Preparando la descarga…','Préparation du téléchargement…');
    try{
      const parts=await Promise.all(fosDownload.parts.map(async part=>{
        const response=await fetch(materials+'jornada-tucuman/'+part.path);
        if(!response.ok)throw new Error('Download unavailable');
        const bytes=await response.arrayBuffer();
        if(bytes.byteLength!==part.bytes)throw new Error('Incomplete download');
        return bytes;
      }));
      const blob=new Blob(parts,{type:'application/vnd.openxmlformats-officedocument.presentationml.presentation'});
      const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())),byte=>byte.toString(16).padStart(2,'0')).join('');
      if(blob.size!==fosDownload.bytes||hash!==fosDownload.sha256)throw new Error('Invalid download');
      const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=fosDownload.filename;
      document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
      downloadStatus.textContent=text('El archivo está listo para guardar.','Le fichier est prêt à enregistrer.');
    }catch{
      downloadStatus.textContent=text('No se pudo descargar el archivo. Revisá tu conexión y volvé a intentarlo.','Le téléchargement a échoué. Vérifie ta connexion et réessaie.');
    }finally{download.disabled=false;download.removeAttribute('aria-busy');}
  });
  fos.append(download,downloadStatus);
  article.append(fos);

  const record=node('section','','formation-work');
  record.append(node('h4',text('Video de la jornada','Vidéo de la journée')));
  paragraph(record,'Registro del encuentro en Tucumán. Podés abrirlo acá o verlo directamente en Drive.','Enregistrement de la rencontre à Tucumán. Tu peux l’ouvrir ici ou le regarder directement sur Drive.');
  const frame=node('div','','formation-video');
  const open=node('button',text('Cargar el video de la jornada','Charger la vidéo de la journée'),'formation-video-load');open.type='button';
  const status=node('p','','formation-video-status');status.setAttribute('role','status');status.hidden=true;
  frame.append(open,status);
  open.addEventListener('click',()=>{
    open.hidden=true;status.hidden=false;status.classList.add('is-loading');status.textContent=text('Cargando la vista previa de Drive…','Chargement de l’aperçu Drive…');frame.setAttribute('aria-busy','true');
    const iframe=document.createElement('iframe');iframe.title=text('Video de la Jornada de Estudiantes de Francés en Tucumán','Vidéo de la Journée des étudiants de français à Tucumán');
    iframe.allowFullscreen=true;iframe.allow='fullscreen';iframe.referrerPolicy='strict-origin-when-cross-origin';
    iframe.addEventListener('load',()=>{frame.setAttribute('aria-busy','false');status.hidden=true;status.classList.remove('is-loading');});
    iframe.src=jornadaVideo.replace('/view','/preview');frame.append(iframe);
  });
  record.append(frame);
  const external=node('a',text('Ver en Google Drive','Voir sur Google Drive'),'secondary-source');external.href=jornadaVideo;external.target='_blank';external.rel='noopener noreferrer';record.append(external);
  paragraph(record,'Si la vista previa no se reproduce, abrí el enlace de Google Drive.','Si l’aperçu ne se lance pas, ouvre le lien Google Drive.');
  article.append(record);
  article.addEventListener('play',event=>{
    if(!(event.target instanceof HTMLMediaElement))return;
    for(const media of document.querySelectorAll<HTMLMediaElement>('audio,video'))if(media!==event.target)media.pause();
  },true);
  article.addEventListener('toggle',event=>{
    if(event.target instanceof HTMLDetailsElement&&!event.target.open)for(const video of event.target.querySelectorAll('video'))video.pause();
  },true);
  return article;
}

export function stopFormationMedia(root:HTMLElement){
  for(const video of root.querySelectorAll('video'))video.pause();
  for(const iframe of root.querySelectorAll('iframe')){
    const frame=iframe.parentElement!;iframe.remove();frame.setAttribute('aria-busy','false');
    const button=frame.querySelector<HTMLButtonElement>('.formation-video-load'),status=frame.querySelector<HTMLElement>('.formation-video-status');
    if(button)button.hidden=false;if(status){status.hidden=true;status.classList.remove('is-loading');}
  }
}
