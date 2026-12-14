# tennaxia-webflow

Scripts custom du site Webflow Tennaxia : un `main.js` qui charge les modules
de `modules/` uniquement sur les pages où ils servent (même organisation que
le projet actforsport).

## Structure

```
main.js                   point d'entrée, liste MODULES { name, selector, load }
modules/
  navScroll.js            .nav_wrap en is-active au scroll
  navDropdowns.js         fermeture des dropdowns de la nav (overlay + Échap)
  announcementBar.js      bannière d'annonces de la Nav (#announcementBar)
  footerSlider.js         slider du footer (.footer_swiper)
  tabsRotation.js         tuiles Data Flow (.data_wrap) et Carbon (.carbon_wrap)
  carbonMobileImages.js   images mobiles de la section Carbon
  heroBars.js             colonnes du hero Home / Partenariat Ortec
  heroMobileSwiper.js     slider mobile du Hero V2 (inactif tant qu'il n'y a qu'une image)
  platformMobileSwiper.js liste Plateforme en slider sous 768px (Home)
  customerMosaic.js       effet mosaïque au survol des logos clients
  heroWhy.js              SVG du hero Why Tennaxia
  pixelReveal.js          SVG « pixels » des sections Earth et Quote
  clickDrag.js            cliquer-glisser horizontal (#clickanddrag ou [data-click-drag])
webflow/
  footer-loader.html      snippet à coller dans Webflow (footer du site)
```

Chaque module exporte `init()`. Un module ne se charge que si son sélecteur est
sur la page ; une erreur est loggée en `[nomDuModule]` sans bloquer les autres.
Les modules ne doivent pas attendre `DOMContentLoaded` (main.js s'en charge).

Règle animations : ne jamais faire `ScrollTrigger.getAll().forEach(t => t.kill())`.
Chaque module garde ses propres triggers et ne tue que ceux-là, et cherche ses
éléments DANS sa section (`root.querySelectorAll`).

## Développer en local

```bash
npm run dev            # sert le dossier sur http://localhost:3000 (CORS, sans cache)
```

Puis ouvrir une page du site avec `?dev=1` (ex. `https://www.tennaxia.com/?dev=1`) :
le loader charge `localhost:3000/main.js` au lieu de jsDelivr. Le choix est
mémorisé dans le navigateur ; `?dev=0` pour revenir à la version en ligne.
Chrome demande la première fois l'autorisation d'accéder au réseau local :
il faut accepter, sinon main.js est bloqué.

## Publier une version

```bash
git add . && git commit -m "…"
git tag v1.0.1 && git push && git push --tags
```

Puis mettre à jour le numéro de version dans l'URL jsDelivr du footer Webflow
(`…/tennaxia-webflow@v1.0.1/main.js`) et republier le site. L'URL versionnée
évite que jsDelivr serve une ancienne version en cache.

## Ajouter un module

1. Créer `modules/monModule.js` qui exporte `init()`.
2. L'ajouter dans `MODULES` (main.js) avec le sélecteur qui le déclenche.
3. Supprimer l'ancien embed / custom code de page correspondant dans Webflow.

## Embeds Webflow à supprimer une fois la version publiée

Sinon le code tourne deux fois (les modules se protègent contre la double
initialisation, mais autant nettoyer).

| Module | Ancien code dans Webflow |
|---|---|
| navScroll | embed de la Nav : script `navWrap.classList.add('is-active')` au scroll |
| navDropdowns | embed de la Nav : script de fermeture des dropdowns (overlay + Échap) |
| announcementBar | embed de la Nav : bloc `new Swiper('.swiper-announcement'…)` + la ligne qui recharge `swiper-bundle.min.js` (doublon du footer des Site settings) |
| footerSlider | embed du Footer (`new Swiper('.footer_swiper'…)`) |
| tabsRotation | `.hidden-script` des sections `.data_wrap` (Home, Ortec) et `.carbon_wrap` (12 pages produit) |
| carbonMobileImages | embed « Duplication des images desktop vers mobile » (pages produit) |
| heroBars | `.hidden-script` du hero Home et du hero Partenariat Ortec |
| heroMobileSwiper | `.hidden-script` du Hero V2 (Home, Ortec) |
| platformMobileSwiper | `.hidden-script` de la section Plateforme (Home) |
| customerMosaic | `.hidden-script` des sections `customer_wrap` (mosaïque + script mort `is-nav`) |
| heroWhy | embed du hero Why (Why Tennaxia, études de cas) |
| pixelReveal | les deux embeds Earth et Quote (Why Tennaxia) |
| clickDrag | embed `#clickanddrag` (Why Tennaxia + études de cas, 7 pages) |

Le bloc `<style>` de l'embed Nav reste dans Webflow. Restent hors repo pour
l'instant : sélecteur de langue (embed `.hide`), modale de connexion,
formulaires HubSpot, analytics.

## Points relevés pendant la migration

- Le script Flowbase `boosters-tab-rotation` (jsDelivr) est bloqué par son
  attribut `integrity` sur toutes les pages : il ne se charge pas, il peut
  être retiré.
- Le Hero V2 mobile n'a qu'une image dans `.home-hero_mobile_swiper` (pas de
  slides ni de points) : le slider ne peut pas tourner en l'état.
