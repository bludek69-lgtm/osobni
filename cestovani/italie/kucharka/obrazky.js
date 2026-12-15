(() => {
  'use strict';

  const fryingGuanciale = {
    file: 'recepty/rigatoni-alla-gricia-krok-1-1.webp',
    alt: 'Kousky guanciale se opékají na tmavé pánvi.',
    title: 'Rigatoni Alla Gricia 4',
    author: 'Key West Wedding Photography',
    url: 'https://commons.wikimedia.org/wiki/File:Rigatoni_Alla_Gricia_4.jpg',
    license: 'CC BY 2.0',
    licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    changes: 'Převedeno do WebP',
    note: 'Guanciale se opeče na pánvi a pustí tuk.'
  };

  // Každá fotografie má vlastní zdroj a licenci.
  const photos = {
    "tartiflette-valdigne": {
      "cover": {
        "file": "recepty/tartiflette-valdigne.webp",
        "alt": "Upečená tartiflette se zlatou vrstvou Reblochonu v míse",
        "title": "Une tartiflette sortie du four",
        "author": "Benoît Prieur",
        "url": "https://commons.wikimedia.org/wiki/File:Une_tartiflette_sortie_du_four.jpg",
        "license": "CC0 1.0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "torciglione-umbro": {
      "cover": {
        "file": "recepty/torciglione-umbro.webp",
        "alt": "Hotový mandlový torciglione stočený do spirály",
        "title": "Torciglione brutto",
        "author": "cantalamessa",
        "url": "https://commons.wikimedia.org/wiki/File:Torciglione_brutto.JPG",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "changes": "Převedeno do WebP"
      }
    },
    "pappardelle-ternane-cinghiale": {
      "cover": {
        "file": "recepty/pappardelle-ternane-cinghiale.webp",
        "alt": "Pappardelle s kančím ragú v Terni",
        "title": "Pappardelle ternane al cinghiale",
        "author": "I-Food",
        "url": "https://commons.wikimedia.org/wiki/File:Pappardelle_ternane_al_cinghiale.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "changes": "Převedeno do WebP"
      }
    },
    "baicoli-veneziani": {
      "cover": {
        "file": "recepty/baicoli-veneziani.webp",
        "alt": "Dozlatova opečené tenké plátky benátských baicoli",
        "title": "Baicoli",
        "author": "Semolo75",
        "url": "https://commons.wikimedia.org/wiki/File:Baicoli.jpg",
        "license": "Volné dílo (PD-self)",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-self",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "acquacotta-maremmana": {
      "cover": {
        "file": "recepty/acquacotta-maremmana.webp",
        "alt": "Maremmská cibulová polévka s vejcem",
        "title": "Acquacotta soup (cropped)",
        "author": "Giorgio Minguzzi from Italy",
        "url": "https://commons.wikimedia.org/wiki/File:Acquacotta_soup_(cropped).jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "acquasale-lucana": {
      "cover": {
        "file": "recepty/acquasale-lucana.webp",
        "alt": "Chlebová polévka s vejci a cibulí",
        "title": "Acquasale",
        "author": "Rocco Lucia",
        "url": "https://commons.wikimedia.org/wiki/File:Acquasale.jpg",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "agnolotti-del-plin": {
      "cover": {
        "file": "recepty/agnolotti-del-plin.webp",
        "alt": "Piemontské masové taštičky se štípnutým okrajem",
        "title": "Agnolotti al plin",
        "author": "Andrea Marchisio",
        "url": "https://commons.wikimedia.org/wiki/File:Agnolotti_al_plin.JPG",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "arancine-palermitane-al-ragu": {
      "cover": {
        "file": "recepty/arancine-palermitane-al-ragu.webp",
        "alt": "Palermské rýžové koule s ragù",
        "title": "Arancina alla carne del Bar Grazia di Alcamo (tagliata a metà)",
        "author": "Ensahequ",
        "url": "https://commons.wikimedia.org/wiki/File:Arancina_alla_carne_del_Bar_Grazia_di_Alcamo_(tagliata_a_met%C3%A0).jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "arrosticini": {
      "steps": {
        "1": [
          {
            "file": "recepty/arrosticini-krok-2-1.webp",
            "alt": "Kousky ovčího masa napíchané na špízcích před grilováním.",
            "title": "Arrosticini abruzzesi 01",
            "author": "Superchilum",
            "url": "https://commons.wikimedia.org/wiki/File:Arrosticini_abruzzesi_01.jpg",
            "license": "CC BY 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
            "changes": "Převedeno do WebP",
            "note": "Kousky ovčího masa napíchané na špízcích před grilováním."
          }
        ],
        "2": [
          {
            "file": "recepty/arrosticini-krok-3-1.webp",
            "alt": "Ovčí špízy se opékají na úzkém grilu.",
            "title": "Arrosticini abruzzesi 02",
            "author": "Superchilum",
            "url": "https://commons.wikimedia.org/wiki/File:Arrosticini_abruzzesi_02.jpg",
            "license": "CC BY 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
            "changes": "Převedeno do WebP",
            "note": "Ovčí špízy se opékají na úzkém grilu."
          }
        ]
      },
      "cover": {
        "file": "recepty/arrosticini.webp",
        "alt": "Abruzzské špízky z ovčího masa",
        "title": "Arrosticini 01",
        "author": "User:Raboe001",
        "url": "https://commons.wikimedia.org/wiki/File:Arrosticini_01.jpg",
        "license": "CC BY-SA 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
        "changes": "Převedeno do WebP"
      }
    },
    "baccala-alla-vicentina": {
      "cover": {
        "file": "recepty/baccala-alla-vicentina.webp",
        "alt": "Tresčí ragú po vicentsku",
        "title": "Baccalà alla Vicentina",
        "author": "Diego",
        "url": "https://commons.wikimedia.org/wiki/File:Baccal%C3%A0_alla_Vicentina.jpg",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "baccala-mantecato": {
      "cover": {
        "file": "recepty/baccala-mantecato.webp",
        "alt": "Benátská našlehaná treska na topinky",
        "title": "Baccalà mantecato con polenta La Nuova Perla",
        "author": "Benreis",
        "url": "https://commons.wikimedia.org/wiki/File:Baccal%C3%A0_mantecato_con_polenta_La_Nuova_Perla.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "baci-di-dama": {
      "cover": {
        "file": "recepty/baci-di-dama.webp",
        "alt": "Lískové pusinky plněné čokoládou",
        "title": "Baci di dama closeup",
        "author": "Okhjon",
        "url": "https://commons.wikimedia.org/wiki/File:Baci_di_dama_closeup.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "bagna-caoda": {
      "steps": {
        "1": [
          {
            "file": "recepty/bagna-caoda-krok-2-1.webp",
            "alt": "Začátek pomalého zahřívání omáčky na sporáku.",
            "title": "Inizio bagna caoda in cottura sulla stufa",
            "author": "F Ceragioli",
            "url": "https://commons.wikimedia.org/wiki/File:Inizio_bagna_caoda_in_cottura_sulla_stufa.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Začátek pomalého zahřívání omáčky na sporáku."
          }
        ]
      },
      "cover": {
        "file": "recepty/bagna-caoda.webp",
        "alt": "Piemontská teplá ančovičková omáčka",
        "title": "Bagna càuda (2016-01-30)",
        "author": "Lombroso",
        "url": "https://commons.wikimedia.org/wiki/File:Bagna_c%C3%A0uda_(2016-01-30).jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "bagnet-verd": {
      "steps": {
        "1": [
          {
            "file": "recepty/bagnet-verd-krok-2-1.webp",
            "alt": "Sekání petržele na piemontskou zelenou omáčku.",
            "title": "Bagnetto verde persil cutting",
            "author": "F Ceragioli",
            "url": "https://commons.wikimedia.org/wiki/File:Bagnetto_verde_persil_cutting.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Sekání petržele na piemontskou zelenou omáčku."
          },
          {
            "file": "recepty/bagnet-verd-krok-2-2.webp",
            "alt": "Sekání kapar a ančoviček při přípravě bagnètu.",
            "title": "Bagnetto verde capers and anchovy cutting",
            "author": "F Ceragioli",
            "url": "https://commons.wikimedia.org/wiki/File:Bagnetto_verde_capers_and_anchovy_cutting.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Sekání kapar a ančoviček při přípravě bagnètu."
          },
          {
            "file": "recepty/bagnet-verd-krok-2-3.webp",
            "alt": "Přidání česneku do piemontské zelené omáčky.",
            "title": "Bagnetto verde garlic squeezing",
            "author": "F Ceragioli",
            "url": "https://commons.wikimedia.org/wiki/File:Bagnetto_verde_garlic_squeezing.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Přidání česneku do piemontské zelené omáčky."
          }
        ]
      },
      "cover": {
        "file": "recepty/bagnet-verd.webp",
        "alt": "Petrželová omáčka s kapary",
        "title": "2016 1129 Turin Bagnet Verd",
        "author": "Takeaway",
        "url": "https://commons.wikimedia.org/wiki/File:2016_1129_Turin_Bagnet_Verd.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "bigoli-con-l-anatra": {
      "cover": {
        "file": "recepty/bigoli-con-l-anatra.webp",
        "alt": "Varianta s kachním ragú a praženými lískovými oříšky.",
        "title": "Bigoli alle millepiume",
        "author": "Dèsirèe Tonus",
        "url": "https://commons.wikimedia.org/wiki/File:Bigoli_alle_millepiume.jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP",
        "note": "Varianta s kachním ragú a praženými lískovými oříšky."
      }
    },
    "bonet-piemontese": {
      "cover": {
        "file": "recepty/bonet-piemontese.webp",
        "alt": "Piemontský kakaový krém s karamelem",
        "title": "Bonet",
        "author": "Popo le Chien",
        "url": "https://commons.wikimedia.org/wiki/File:Bonet.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "brodetto-alla-sambenedettese": {
      "cover": {
        "file": "recepty/brodetto-alla-sambenedettese.webp",
        "alt": "Jadranský rybí kotlík ze San Benedetta",
        "title": "Brodetto sambenedettese",
        "author": "© Foto: Luigi936 / Wikipedia",
        "url": "https://commons.wikimedia.org/wiki/File:Brodetto_sambenedettese.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "brodetto-alla-vastese": {
      "cover": {
        "file": "recepty/brodetto-alla-vastese.webp",
        "alt": "Ryby a mušle v rajčatech po vastském způsobu",
        "title": "Brodetto alla vastese",
        "author": "Jtorquy",
        "url": "https://commons.wikimedia.org/wiki/File:Brodetto_alla_vastese.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "bucatini-all-amatriciana": {
      "cover": {
        "file": "recepty/bucatini-all-amatriciana.webp",
        "alt": "Bucatini v rajčatech s guanciale",
        "title": "Bucatini amatriciana Roma 2019",
        "author": "Sergio D’Afflitto",
        "url": "https://commons.wikimedia.org/wiki/File:Bucatini_amatriciana_Roma_2019.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "busiate-pesto-trapanese": {
      "cover": {
        "file": "recepty/busiate-pesto-trapanese.webp",
        "alt": "Kroucené těstoviny s rajčatovo-mandlovým pestem",
        "title": "Pesto alla Trapanese - Wiki Loves Sicilia",
        "author": "8w9d",
        "url": "https://commons.wikimedia.org/wiki/File:Pesto_alla_Trapanese_-_Wiki_Loves_Sicilia.jpg",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "changes": "Převedeno do WebP"
      }
    },
    "calzoncelli-castagne": {
      "cover": {
        "file": "recepty/calzoncelli-castagne.webp",
        "alt": "Smažené kapsičky s kaštany a čokoládou",
        "title": "Calzoncelli melfitani",
        "author": "Generale Lee",
        "url": "https://commons.wikimedia.org/wiki/File:Calzoncelli_melfitani.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "canederli-allo-speck": {
      "cover": {
        "file": "recepty/canederli-allo-speck.webp",
        "alt": "Chlebové knedlíky se speckem",
        "title": "Speckknödel in Brühe",
        "author": "Benreis",
        "url": "https://commons.wikimedia.org/wiki/File:Speckkn%C3%B6del_in_Br%C3%BChe.JPG",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "calcionetti-con-ceci": {
      "cover": {
        "file": "recepty/calcionetti-con-ceci-commons.webp",
        "label": "Fotografie",
        "alt": "Hotové smažené caggionetti v mísách vyložených papírem",
        "title": "Caggionetti (3).jpg",
        "author": "Horcrux",
        "publisher": "Wikimedia Commons",
        "url": "https://commons.wikimedia.org/wiki/File:Caggionetti_(3).jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/",
        "changes": "Zmenšeno na 854 × 1200 px a převedeno do WebP."
      }
    },
    "cannoli-siciliani": {
      "steps": {
        "0": [
          {
            "file": "recepty/cannoli-siciliani-krok-1-1.webp",
            "alt": "Míchání těsta na trubičky.",
            "title": "Preparazione del cannolo - mescolare impasto",
            "author": "Auregann",
            "url": "https://commons.wikimedia.org/wiki/File:Preparazione_del_cannolo_-_mescolare_impasto.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Míchání těsta na trubičky."
          }
        ],
        "1": [
          {
            "file": "recepty/cannoli-siciliani-krok-2-1.webp",
            "alt": "Smažení těsta navinutého na trubičky.",
            "title": "Preparazione del cannolo - frittura impasto",
            "author": "Auregann",
            "url": "https://commons.wikimedia.org/wiki/File:Preparazione_del_cannolo_-_frittura_impasto.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Smažení těsta navinutého na trubičky."
          }
        ],
        "2": [
          {
            "file": "recepty/cannoli-siciliani-krok-3-1.webp",
            "alt": "Plnění usmažených trubiček.",
            "title": "Preparazione del cannolo - riempimento cannoli",
            "author": "Auregann",
            "url": "https://commons.wikimedia.org/wiki/File:Preparazione_del_cannolo_-_riempimento_cannoli.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Zmenšeno a převedeno do WebP",
            "note": "Plnění usmažených trubiček."
          }
        ]
      },
      "cover": {
        "file": "recepty/cannoli-siciliani.webp",
        "alt": "Sicilské trubičky s ricottou",
        "title": "Cannoli siciliani (7472226896)",
        "author": "mat's eye",
        "url": "https://commons.wikimedia.org/wiki/File:Cannoli_siciliani_(7472226896).jpg",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "cantucci-toscani": {
      "cover": {
        "file": "recepty/cantucci-toscani.webp",
        "alt": "Dvakrát pečené mandlové sušenky",
        "title": "I cantuccini",
        "author": "Matteo Bertini",
        "url": "https://commons.wikimedia.org/wiki/File:I_cantuccini.jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "caponata-siciliana": {
      "cover": {
        "file": "recepty/caponata-siciliana.webp",
        "alt": "Sladkokyselý lilek s kapary a olivami",
        "title": "Sicilian caponata",
        "author": "Massimoweb",
        "url": "https://commons.wikimedia.org/wiki/File:Sicilian_caponata.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "carciofi-alla-romana": {
      "cover": {
        "file": "recepty/carciofi-alla-romana.webp",
        "alt": "Římské dušené artyčoky s bylinkami",
        "title": "Carciofi alla Romana",
        "author": "C. Shen",
        "url": "https://commons.wikimedia.org/wiki/File:Carciofi_alla_Romana.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "cartellate-al-vincotto": {
      "steps": {
        "1": [
          {
            "file": "recepty/cartellate-al-vincotto-krok-2-1.webp",
            "alt": "Nařezané proužky těsta a stočené růžičky před smažením.",
            "title": "Cartellate di Canosa (4)",
            "author": "Horcrux",
            "url": "https://commons.wikimedia.org/wiki/File:Cartellate_di_Canosa_(4).jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Nařezané proužky těsta a stočené růžičky před smažením."
          }
        ],
        "2": [
          {
            "file": "recepty/cartellate-al-vincotto-krok-3-1.webp",
            "alt": "Usmažené růžičky při okapávání před dochucením.",
            "title": "Cartellate di Canosa (5)",
            "author": "Horcrux",
            "url": "https://commons.wikimedia.org/wiki/File:Cartellate_di_Canosa_(5).jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Usmažené růžičky při okapávání před dochucením."
          }
        ]
      },
      "cover": {
        "file": "recepty/cartellate-al-vincotto.webp",
        "alt": "Vánoční křupavé růžičky s vincottem",
        "title": "Cartellate",
        "author": "92bari",
        "url": "https://commons.wikimedia.org/wiki/File:Cartellate.JPG",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "cassoeula-lombarda": {
      "cover": {
        "file": "recepty/cassoeula-lombarda.webp",
        "alt": "Vepřové ragú s kapustou",
        "title": "Cassoeula",
        "author": "Remulazz",
        "url": "https://commons.wikimedia.org/wiki/File:Cassoeula.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "castagnaccio": {
      "steps": {
        "1": [
          {
            "file": "recepty/castagnaccio-krok-2-1.webp",
            "alt": "Příprava kaštanového koláče na plechu.",
            "title": "Preparazione del castagnaccio",
            "author": "Sara Varlani",
            "url": "https://commons.wikimedia.org/wiki/File:Preparazione_del_castagnaccio.jpg",
            "license": "CC BY-SA 2.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
            "changes": "Převedeno do WebP",
            "note": "Příprava kaštanového koláče na plechu."
          }
        ]
      },
      "cover": {
        "file": "recepty/castagnaccio.webp",
        "alt": "Kaštanový koláč s rozmarýnem",
        "title": "Castagnaccio with pine nuts",
        "author": "Gordon Joly",
        "url": "https://commons.wikimedia.org/wiki/File:Castagnaccio_with_pine_nuts.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "chitarra-con-pallottine": {
      "cover": {
        "file": "recepty/chitarra-con-pallottine.webp",
        "alt": "Hranaté špagety s masovými kuličkami",
        "title": "Spaghetti alla chitarra con pallottine (Teramo)",
        "author": "Horcrux",
        "url": "https://commons.wikimedia.org/wiki/File:Spaghetti_alla_chitarra_con_pallottine_(Teramo).jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "ciambotta-lucana": {
      "cover": {
        "file": "recepty/ciambotta-lucana.webp",
        "alt": "Letní zelenina s rajčaty a vejci",
        "title": "Ciambotta di Vietri di Potenza",
        "author": "Raffcard",
        "url": "https://commons.wikimedia.org/wiki/File:Ciambotta_di_Vietri_di_Potenza.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "ciaramicola-perugina": {
      "cover": {
        "file": "recepty/ciaramicola-perugina.webp",
        "alt": "Perugijský růžový věnec se sněhem",
        "title": "Ciaramicola 03",
        "author": "WikiO&L1026",
        "url": "https://commons.wikimedia.org/wiki/File:Ciaramicola_03.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "cotoletta-alla-milanese": {
      "cover": {
        "file": "recepty/cotoletta-alla-milanese.webp",
        "alt": "Milánský telecí řízek s kostí",
        "title": "Cotoletta alla milanese in milano",
        "author": "Vaselineeeeeeee",
        "url": "https://commons.wikimedia.org/wiki/File:Cotoletta_alla_milanese_in_milano.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "crescentine-modenesi": {
      "cover": {
        "file": "recepty/crescentine-modenesi.webp",
        "alt": "Modenské chlebíčky z pánve",
        "title": "Tigelle of Modena",
        "author": "Nerodiseppia",
        "url": "https://commons.wikimedia.org/wiki/File:Tigelle_of_Modena.JPG",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "culurgiones-ogliastrini": {
      "steps": {
        "2": [
          {
            "file": "recepty/culurgiones-ogliastrini-krok-3-1.webp",
            "alt": "Ručně uzavřená taštička s typickým švem před vařením.",
            "title": "Culurgione",
            "author": "andria",
            "url": "https://commons.wikimedia.org/wiki/File:Culurgione.jpg",
            "license": "CC BY-SA 2.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
            "changes": "Převedeno do WebP",
            "note": "Ručně uzavřená taštička s typickým švem před vařením."
          }
        ]
      },
      "cover": {
        "file": "recepty/culurgiones-ogliastrini.webp",
        "alt": "Sardinské taštičky s bramborami a mátou",
        "title": "Culurgiones Ogliastra",
        "author": "Marica Massaro",
        "url": "https://commons.wikimedia.org/wiki/File:Culurgiones_Ogliastra.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "erbazzone-reggiano": {
      "cover": {
        "file": "recepty/erbazzone-reggiano.webp",
        "alt": "Reggijský koláč s mangoldem",
        "title": "Scarpasòun",
        "author": "Sciking",
        "url": "https://commons.wikimedia.org/wiki/File:Scarpas%C3%B2un.jpg",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "fagioli-all-uccelletto": {
      "cover": {
        "file": "recepty/fagioli-all-uccelletto.webp",
        "alt": "Bílé fazole s rajčaty a šalvějí",
        "title": "Fagioli cannellini all'uccelletto",
        "author": "Aplasia",
        "url": "https://commons.wikimedia.org/wiki/File:Fagioli_cannellini_all%27uccelletto.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "farinata-di-ceci": {
      "cover": {
        "file": "recepty/farinata-di-ceci.webp",
        "alt": "Ligurská cizrnová placka",
        "title": "Farinata di ceci 01",
        "author": "Alessio Sbarbaro User_talk:Yoggysot",
        "url": "https://commons.wikimedia.org/wiki/File:Farinata_di_ceci_01.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "fegato-alla-veneziana": {
      "cover": {
        "file": "recepty/fegato-alla-veneziana.webp",
        "alt": "Benátská telecí játra s cibulí",
        "title": "Fegato alla Veneziana",
        "author": "Görgött - Chris Nilson",
        "url": "https://commons.wikimedia.org/wiki/File:Fegato_alla_Veneziana.jpg",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "ferratelle": {
      "cover": {
        "file": "recepty/ferratelle.webp",
        "alt": "Tenké citronové oplatky",
        "title": "Pizzelle o ferratelle",
        "author": "Controllore Fiscale",
        "url": "https://commons.wikimedia.org/wiki/File:Pizzelle_o_ferratelle.JPG",
        "license": "Volné dílo",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Help:Public_domain",
        "changes": "Převedeno do WebP"
      }
    },
    "ferretti-peperoni-cruschi": {
      "cover": {
        "file": "recepty/ferretti-peperoni-cruschi.webp",
        "alt": "Těstoviny s křupavými paprikami a drobky",
        "title": "Frizzuli con peperoni cruschi 2",
        "author": "Generale Lee",
        "url": "https://commons.wikimedia.org/wiki/File:Frizzuli_con_peperoni_cruschi_2.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "fileja-nduja": {
      "cover": {
        "file": "recepty/fileja-nduja.webp",
        "alt": "Kalábrijské závitky s ’ndujou",
        "title": "Fileja-nduja-recipe",
        "author": "Maxfalduto",
        "url": "https://commons.wikimedia.org/wiki/File:Fileja-nduja-recipe.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "focaccia-barese": {
      "cover": {
        "file": "recepty/focaccia-barese.webp",
        "alt": "Bareská focaccia s rajčaty a olivami",
        "title": "FocacciaBarese",
        "author": "Elfmir",
        "url": "https://commons.wikimedia.org/wiki/File:FocacciaBarese.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "focaccia-di-recco": {
      "cover": {
        "file": "recepty/focaccia-di-recco.webp",
        "alt": "Tenká sýrová placka po způsobu Recca",
        "title": "Focaccia col formaggio 03",
        "author": "Alessio Sbarbaro User_talk:Yoggysot",
        "url": "https://commons.wikimedia.org/wiki/File:Focaccia_col_formaggio_03.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "focaccia-genovese": {
      "cover": {
        "file": "recepty/focaccia-genovese.webp",
        "alt": "Janovská focaccia s olivovým olejem",
        "title": "Focaccia genovese su tagliere in legno, 1",
        "author": "Teatroge",
        "url": "https://commons.wikimedia.org/wiki/File:Focaccia_genovese_su_tagliere_in_legno,_1.jpg",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "changes": "Převedeno do WebP"
      }
    },
    "frico-carnico": {
      "cover": {
        "file": "recepty/frico-carnico.webp",
        "alt": "Furlanská bramborová placka s Montasiem",
        "title": "Fricotenero",
        "author": "Dorothy61n1 at Italian Wikipedia",
        "url": "https://commons.wikimedia.org/wiki/File:Fricotenero.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "friselle-al-pomodoro": {
      "cover": {
        "file": "recepty/friselle-al-pomodoro.webp",
        "alt": "Křupavé friselle s rajčaty",
        "title": "Fresella - ND0 6289 (9878608696)",
        "author": "N i c o l a from Fiumicino (Rome), Italy",
        "url": "https://commons.wikimedia.org/wiki/File:Fresella_-_ND0_6289_(9878608696).jpg",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "frustingo-marchigiano": {
      "cover": {
        "file": "recepty/frustingo-marchigiano.webp",
        "alt": "Vánoční fíkový moučník",
        "title": "Frustingo",
        "author": "Crigler",
        "url": "https://commons.wikimedia.org/wiki/File:Frustingo.png",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "gatto-di-patate": {
      "cover": {
        "file": "recepty/gatto-di-patate.webp",
        "alt": "Bramborový nákyp se sýrem a šunkou",
        "title": "Gattò di patate",
        "author": "Stefania Curci",
        "url": "https://commons.wikimedia.org/wiki/File:Gatt%C3%B2_di_patate.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "gnocchi-sorrentina": {
      "cover": {
        "file": "recepty/gnocchi-sorrentina.webp",
        "alt": "Noky zapečené v rajčatech s mozzarellou",
        "title": "Gnocchi alla sorrentina",
        "author": "Davide Zambelli",
        "url": "https://commons.wikimedia.org/wiki/File:Gnocchi_alla_sorrentina.jpg",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "gnocco-fritto-emiliano": {
      "cover": {
        "file": "recepty/gnocco-fritto-emiliano.webp",
        "alt": "Ukázka podávání se salámem.",
        "title": "Gnocco fritto",
        "author": "paPisc from Bologna",
        "url": "https://commons.wikimedia.org/wiki/File:Gnocco_fritto.jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP",
        "note": "Ukázka podávání se salámem."
      }
    },
    "granita-alle-mandorle": {
      "cover": {
        "file": "recepty/granita-alle-mandorle.webp",
        "alt": "Sicilská mandlová granita",
        "title": "Granita alle mandorle (dettaglio)",
        "author": "Stella",
        "url": "https://commons.wikimedia.org/wiki/File:Granita_alle_mandorle_(dettaglio).jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "grissini-stirati-torinesi": {
      "steps": {
        "1": [
          {
            "file": "recepty/grissini-stirati-torinesi-krok-2-1.webp",
            "alt": "Natažené chlebové tyčinky před pečením.",
            "title": "Making Grissini (2773259881)",
            "author": "Francesca",
            "url": "https://commons.wikimedia.org/wiki/File:Making_Grissini_(2773259881).jpg",
            "license": "CC BY 2.0",
            "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
            "changes": "Převedeno do WebP",
            "note": "Natažené chlebové tyčinky před pečením."
          }
        ]
      },
      "cover": {
        "file": "recepty/grissini-stirati-torinesi.webp",
        "alt": "Tenké turínské tyčinky",
        "title": "Grissinistirati",
        "author": "K.Weise",
        "url": "https://commons.wikimedia.org/wiki/File:Grissinistirati.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "gubana-valli-natisone": {
      "cover": {
        "file": "recepty/gubana-valli-natisone.webp",
        "alt": "Kynutý ořechový závin z údolí Natisone",
        "title": "Gubana - Interior (452273489)",
        "author": "Eric Fung from Toronto, Canada",
        "url": "https://commons.wikimedia.org/wiki/File:Gubana_-_Interior_(452273489).jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "insalata-caprese": {
      "cover": {
        "file": "recepty/insalata-caprese.webp",
        "alt": "Salát z rajčat, mozzarelly a bazalky",
        "title": "Caprese-1",
        "author": "Rainer Zenz",
        "url": "https://commons.wikimedia.org/wiki/File:Caprese-1.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "changes": "Převedeno do WebP"
      }
    },
    "jota-triestina": {
      "cover": {
        "file": "recepty/jota-triestina.webp",
        "alt": "Terstská fazolová polévka s kysaným zelím",
        "title": "Jota 02",
        "author": "Petar43",
        "url": "https://commons.wikimedia.org/wiki/File:Jota_02.JPG",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "kaiserschmarren-alto-adige": {
      "cover": {
        "file": "recepty/kaiserschmarren-alto-adige.webp",
        "alt": "Trhanec podávaný s brusinkami.",
        "title": "Kaiserschmarrn-mitPreiselbeeren",
        "author": "Hans-Werner Roth",
        "url": "https://commons.wikimedia.org/wiki/File:Kaiserschmarrn-mitPreiselbeeren.jpg",
        "license": "Volné dílo",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Help:Public_domain",
        "changes": "Zmenšeno a převedeno do WebP",
        "note": "Trhanec podávaný s brusinkami."
      }
    },
    "lasagne-verdi-bolognesi": {
      "cover": {
        "file": "recepty/lasagne-verdi-bolognesi.webp",
        "alt": "Zelené boloňské lasagne",
        "title": "Lasagna bolognese",
        "author": "Sambawamba",
        "url": "https://commons.wikimedia.org/wiki/File:Lasagna_bolognese.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "maccheroncini-campofilone-al-ragu": {
      "cover": {
        "file": "recepty/maccheroncini-campofilone-al-ragu.webp",
        "alt": "Jemné nudle z Campofilone s ragù",
        "title": "Maccheroncini di Campofilone",
        "author": "Chicafratta",
        "url": "https://commons.wikimedia.org/wiki/File:Maccheroncini_di_Campofilone.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "malloreddus-alla-campidanese": {
      "cover": {
        "file": "recepty/malloreddus-alla-campidanese.webp",
        "alt": "Sardinské mušličky s klobásovým ragù",
        "title": "Sardo Cucina, Fitzrovia, London (5147126888)",
        "author": "Ewan Munro from London, UK",
        "url": "https://commons.wikimedia.org/wiki/File:Sardo_Cucina,_Fitzrovia,_London_(5147126888).jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "mecoulin-di-cogne": {
      "cover": {
        "file": "recepty/mecoulin-di-cogne.webp",
        "alt": "Sladký rozinkový chléb z Cogne",
        "title": "Mecoulin di Cogne q2",
        "author": "Patafisik",
        "url": "https://commons.wikimedia.org/wiki/File:Mecoulin_di_Cogne_q2.JPG",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "mesciua": {
      "cover": {
        "file": "recepty/mesciua.webp",
        "alt": "Polévka z cizrny, fazolí a pšenice",
        "title": "Mescciüa",
        "author": "Pampuco",
        "url": "https://commons.wikimedia.org/wiki/File:Mescci%C3%BCa.png",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "minestra-orzo-alto-adige": {
      "cover": {
        "file": "recepty/minestra-orzo-alto-adige.webp",
        "alt": "Jihotyrolská kroupová polévka",
        "title": "Gerstensuppe Tuffalm",
        "author": "Benreis",
        "url": "https://commons.wikimedia.org/wiki/File:Gerstensuppe_Tuffalm.JPG",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "mondeghili-milanesi": {
      "cover": {
        "file": "recepty/mondeghili-milanesi.webp",
        "alt": "Milánské placičky z vařeného hovězího",
        "title": "Mondeghili traditional shape",
        "author": "user:SWT666",
        "url": "https://commons.wikimedia.org/wiki/File:Mondeghili_traditional_shape.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "morzello-catanzarese": {
      "cover": {
        "file": "recepty/morzello-catanzarese.webp",
        "alt": "Pikantní catanzarské dršťky v pittě",
        "title": "Morzello (Morzeddhu)",
        "author": "Roberto Talarico",
        "url": "https://commons.wikimedia.org/wiki/File:Morzello_(Morzeddhu).jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "olive-allascolana": {
      "cover": {
        "file": "recepty/olive-allascolana.webp",
        "alt": "Smažené plněné olivy z Ascoli",
        "title": "Olive all'ascolana",
        "author": "Manuela Zangara",
        "url": "https://commons.wikimedia.org/wiki/File:Olive_all%27ascolana.jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "orecchiette-cime-di-rapa": {
      "steps": {
        "1": [
          {
            "file": "recepty/orecchiette-cime-di-rapa-krok-2-1.webp",
            "alt": "Těstovinová ouška s natí v hrnci.",
            "title": "Orecchiette con le cime di rapa nel pentolone",
            "author": "Florixc",
            "url": "https://commons.wikimedia.org/wiki/File:Orecchiette_con_le_cime_di_rapa_nel_pentolone.jpeg",
            "license": "CC0",
            "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
            "changes": "Převedeno do WebP",
            "note": "Těstovinová ouška s natí v hrnci."
          }
        ]
      },
      "cover": {
        "file": "recepty/orecchiette-cime-di-rapa.webp",
        "alt": "Těstovinová ouška s listy brukve",
        "title": "Orecchiette con cima di rapa",
        "author": "Bonniebartilomo",
        "url": "https://commons.wikimedia.org/wiki/File:Orecchiette_con_cima_di_rapa.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "ossobuco-alla-milanese": {
      "steps": {
        "1": [
          {
            "file": "recepty/ossobuco-alla-milanese-krok-2-1.webp",
            "alt": "Dušení telecí kližky v hrnci.",
            "title": "Ossobuco in pentola",
            "author": "it:Lasagnolo9",
            "url": "https://commons.wikimedia.org/wiki/File:Ossobuco_in_pentola.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Zmenšeno a převedeno do WebP",
            "note": "Dušení telecí kližky v hrnci."
          }
        ]
      },
      "cover": {
        "file": "recepty/ossobuco-alla-milanese.webp",
        "alt": "Ossobuco podávané s milánským šafránovým rizotem.",
        "title": "Ossobuco con risotto alla milanese",
        "author": "pier",
        "url": "https://commons.wikimedia.org/wiki/File:Ossobuco_con_risotto_alla_milanese.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Zmenšeno a převedeno do WebP",
        "note": "Ossobuco podávané s milánským šafránovým rizotem."
      }
    },
    "pallotte-cace-e-ove": {
      "cover": {
        "file": "recepty/pallotte-cace-e-ove.webp",
        "alt": "Sýrové kuličky v rajčatové omáčce",
        "title": "Pallotte cace e ovo",
        "author": "Cetrone90",
        "url": "https://commons.wikimedia.org/wiki/File:Pallotte_cace_e_ovo.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "pane-frattau-sardo": {
      "cover": {
        "file": "recepty/pane-frattau-sardo.webp",
        "alt": "Listy carasau s rajčaty a vejcem",
        "title": "Pane Frattau",
        "author": "Frattau",
        "url": "https://commons.wikimedia.org/wiki/File:Pane_Frattau.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "panelle-palermitane": {
      "cover": {
        "file": "recepty/panelle-palermitane.webp",
        "alt": "Palermské cizrnové plátky",
        "title": "Pane e panelle",
        "author": "Dedda71",
        "url": "https://commons.wikimedia.org/wiki/File:Pane_e_panelle.jpg",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "panissa-vercellese": {
      "cover": {
        "file": "recepty/panissa-vercellese.webp",
        "alt": "Rýže s fazolemi a salámem z Vercelli",
        "title": "Panissa Vercellese con riso Maratelli",
        "author": "Tatti69",
        "url": "https://commons.wikimedia.org/wiki/File:Panissa_Vercellese_con_riso_Maratelli.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "panpepato-ternano": {
      "cover": {
        "file": "recepty/panpepato-ternano.webp",
        "alt": "Ternský kořeněný ořechový bochánek",
        "title": "Panpepato di Terni",
        "author": "Wander Umbria",
        "url": "https://commons.wikimedia.org/wiki/File:Panpepato_di_Terni.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "panzanella": {
      "cover": {
        "file": "recepty/panzanella.webp",
        "alt": "Toskánský chlebový salát",
        "title": "Italian Panzanella",
        "author": "Heather Katsoulis",
        "url": "https://commons.wikimedia.org/wiki/File:Italian_Panzanella.jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "panzerotti-baresi": {
      "cover": {
        "file": "recepty/panzerotti-baresi.webp",
        "alt": "Smažené kapsy s rajčaty a mozzarellou",
        "title": "Panzerotti Pugliesi",
        "author": "DinaBenedettoFerrandina",
        "url": "https://commons.wikimedia.org/wiki/File:Panzerotti_Pugliesi.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "pappa-al-pomodoro": {
      "cover": {
        "file": "recepty/pappa-al-pomodoro.webp",
        "alt": "Chlebová polévka s rajčaty",
        "title": "Pappa al pomodoro",
        "author": "fugzu from Pistoia, Italia",
        "url": "https://commons.wikimedia.org/wiki/File:Pappa_al_pomodoro.jpg",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "pardulas-con-ricotta": {
      "cover": {
        "file": "recepty/pardulas-con-ricotta.webp",
        "alt": "Sardinské košíčky s ricottou a šafránem",
        "title": "Pardulas",
        "author": "Cedrello",
        "url": "https://commons.wikimedia.org/wiki/File:Pardulas.jpg",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "parrozzo": {
      "cover": {
        "file": "recepty/parrozzo.webp",
        "alt": "Mandlová polokoule s čokoládou",
        "title": "Parrozzo 01",
        "author": "Ra Boe",
        "url": "https://commons.wikimedia.org/wiki/File:Parrozzo_01.JPG",
        "license": "CC BY-SA 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "passatelli-in-brodo": {
      "steps": {
        "2": [
          {
            "file": "recepty/passatelli-in-brodo-krok-3-1.webp",
            "alt": "Vytvarované domácí passatelli před vložením do vývaru.",
            "title": "Passatelli 2",
            "author": "Mannivu",
            "url": "https://commons.wikimedia.org/wiki/File:Passatelli_2.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Vytvarované domácí passatelli před vložením do vývaru."
          },
          {
            "file": "recepty/passatelli-in-brodo-krok-3-2.webp",
            "alt": "Rozdělování uvařených passatelli s vývarem do misek.",
            "title": "Passatelli-piato",
            "author": "No machine-readable author provided. Nerijp assumed (based on copyright claims).",
            "url": "https://commons.wikimedia.org/wiki/File:Passatelli-piato.JPG",
            "license": "CC BY-SA 3.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
            "changes": "Převedeno do WebP",
            "note": "Rozdělování uvařených passatelli s vývarem do misek."
          }
        ]
      },
      "cover": {
        "file": "recepty/passatelli-in-brodo.webp",
        "alt": "Sýrové nudle ze strouhanky ve vývaru",
        "title": "Passatelli",
        "author": "Popo le Chien",
        "url": "https://commons.wikimedia.org/wiki/File:Passatelli.jpg",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "changes": "Převedeno do WebP"
      }
    },
    "pasta-alla-norma": {
      "cover": {
        "file": "recepty/pasta-alla-norma.webp",
        "alt": "Těstoviny s lilkem a slanou ricottou",
        "title": "Pasta alla Norma - Wiki Loves Sicilia",
        "author": "8w9d",
        "url": "https://commons.wikimedia.org/wiki/File:Pasta_alla_Norma_-_Wiki_Loves_Sicilia.jpg",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "changes": "Převedeno do WebP"
      }
    },
    "pasta-con-le-sarde": {
      "cover": {
        "file": "recepty/pasta-con-le-sarde.webp",
        "alt": "Sicilské těstoviny se sardinkami",
        "title": "Pasta con le sarde (Palermo)",
        "author": "Adriao",
        "url": "https://commons.wikimedia.org/wiki/File:Pasta_con_le_sarde_(Palermo).jpg",
        "license": "CC BY 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "pasticciotto-leccese": {
      "cover": {
        "file": "recepty/pasticciotto-leccese.webp",
        "alt": "Křehké košíčky s citronovým krémem",
        "title": "Pasticciotto galatina",
        "author": "I, Calcagnile Floriano, User:Florixc https://www.flickr.com/photos/florixc/",
        "url": "https://commons.wikimedia.org/wiki/File:Pasticciotto_galatina.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "pastiera-napoletana": {
      "cover": {
        "file": "recepty/pastiera-napoletana.webp",
        "alt": "Velikonoční koláč s ricottou a pšenicí",
        "title": "Pastiera Napoletana",
        "author": "Mattia Luigi Nappi (Mattia Luigi Nappi)",
        "url": "https://commons.wikimedia.org/wiki/File:Pastiera_Napoletana.JPG",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "changes": "Převedeno do WebP"
      }
    },
    "piadina-romagnola": {
      "steps": {
        "2": [
          {
            "file": "recepty/piadina-romagnola-krok-3-1.webp",
            "alt": "Opékání piadiny nasucho.",
            "title": "Piadina-cuisson",
            "author": "No machine-readable author provided. Nerijp assumed (based on copyright claims).",
            "url": "https://commons.wikimedia.org/wiki/File:Piadina-cuisson.JPG",
            "license": "CC BY-SA 3.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
            "changes": "Převedeno do WebP",
            "note": "Opékání piadiny nasucho."
          }
        ]
      },
      "cover": {
        "file": "recepty/piadina-romagnola.webp",
        "alt": "Romagnolské placky z pánve",
        "title": "Piadina romagnola",
        "author": "Xaura",
        "url": "https://commons.wikimedia.org/wiki/File:Piadina_romagnola.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "changes": "Převedeno do WebP"
      }
    },
    "pici-all-aglione": {
      "steps": {
        "2": [
          {
            "file": "recepty/pici-all-aglione-krok-3-1.webp",
            "alt": "Ručně vyválené pici před vařením.",
            "title": "Raw pici",
            "author": "fugzu",
            "url": "https://commons.wikimedia.org/wiki/File:Raw_pici.jpg",
            "license": "CC BY 2.0",
            "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
            "changes": "Zmenšeno a převedeno do WebP",
            "note": "Ručně vyválené pici před vařením."
          }
        ]
      },
      "cover": {
        "file": "recepty/pici-all-aglione.webp",
        "alt": "Ručně válené nudle s rajčaty a aglione",
        "title": "Pici all'aglione",
        "author": "Superchilum",
        "url": "https://commons.wikimedia.org/wiki/File:Pici_all%27aglione.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "pitta-catanzarese": {
      "cover": {
        "file": "recepty/pitta-catanzarese.webp",
        "alt": "Catanzarský chlebový prstenec",
        "title": "Pitta",
        "author": "DinaBenedettoFerrandina",
        "url": "https://commons.wikimedia.org/wiki/File:Pitta.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "pitta-mpigliata": {
      "cover": {
        "file": "recepty/pitta-mpigliata.webp",
        "alt": "Sváteční šneky s ořechy, rozinkami a medem",
        "title": "Pitta 'mpigliata",
        "author": "Faffy87 at Italian Wikipedia",
        "url": "https://commons.wikimedia.org/wiki/File:Pitta_%27mpigliata.jpg",
        "license": "Volné dílo",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Help:Public_domain",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "pizza-di-formaggio-marchigiana": {
      "cover": {
        "file": "recepty/pizza-di-formaggio-marchigiana.webp",
        "alt": "Velikonoční sýrový bochník",
        "title": "Pizza pasqua 004",
        "author": "Lillolollo",
        "url": "https://commons.wikimedia.org/wiki/File:Pizza_pasqua_004.jpg",
        "license": "Volné dílo",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Help:Public_domain",
        "changes": "Převedeno do WebP"
      }
    },
    "pizza-di-scarola": {
      "cover": {
        "file": "recepty/pizza-di-scarola.webp",
        "alt": "Neapolský koláč s listovou čekankou",
        "title": "Pizza di scarola",
        "author": "Silvia from Arancia & Cioccolato",
        "url": "https://commons.wikimedia.org/wiki/File:Pizza_di_scarola.jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "pizza-margherita-domaci": {
      "cover": {
        "file": "recepty/pizza-margherita-domaci.webp",
        "alt": "Domácí neapolská margherita",
        "title": "Margherita Originale",
        "author": "Mario56",
        "url": "https://commons.wikimedia.org/wiki/File:Margherita_Originale.JPG",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "pizzoccheri-valtellinesi": {
      "cover": {
        "file": "recepty/pizzoccheri-valtellinesi.webp",
        "alt": "Pohankové nudle s kapustou a sýrem",
        "title": "Teglia di pizzoccheri della Valtellina",
        "author": "Aplasia",
        "url": "https://commons.wikimedia.org/wiki/File:Teglia_di_pizzoccheri_della_Valtellina.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "presnitz-triestino": {
      "cover": {
        "file": "recepty/presnitz-triestino.webp",
        "alt": "Terstská listová spirála s ořechy",
        "title": "Due presnitz",
        "author": "Holapaco77",
        "url": "https://commons.wikimedia.org/wiki/File:Due_presnitz.jpg",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "rafanata-lucana": {
      "cover": {
        "file": "recepty/rafanata-lucana.webp",
        "alt": "Zapečená omeleta s křenem a sýrem",
        "title": "Rafanata",
        "author": "Salvatore Capalbi",
        "url": "https://commons.wikimedia.org/wiki/File:Rafanata.jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "ragu-alla-bolognese": {
      "cover": {
        "file": "recepty/ragu-alla-bolognese.webp",
        "alt": "Tagliatelle s boloňským ragú",
        "title": "Tagliatelle s boloňským ragú",
        "author": "Luděk Budinský",
        "license": "Vlastní fotografie",
        "url": "https://cestovatel69.cz/cestovani/italie/kuchyne.html#fotky-recepty",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "ragu-napoletano": {
      "steps": {
        "1": [
          {
            "file": "recepty/ragu-napoletano-krok-2-1.webp",
            "alt": "Neapolské ragú v hrnci.",
            "title": "Pentola di Ragù Napoletano",
            "author": "CristianoMay",
            "url": "https://commons.wikimedia.org/wiki/File:Pentola_di_Rag%C3%B9_Napoletano.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Neapolské ragú v hrnci."
          }
        ]
      },
      "cover": {
        "file": "recepty/ragu-napoletano.webp",
        "alt": "Neapolské ragú z pomalu dušeného masa",
        "title": "Ragù napoletano",
        "author": "[2]",
        "url": "https://commons.wikimedia.org/wiki/File:Rag%C3%B9_napoletano.jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "ribollita": {
      "cover": {
        "file": "recepty/ribollita.webp",
        "alt": "Chlebová polévka s fazolemi a černou kapustou",
        "title": "Ribollita Siena",
        "author": "Ta4e Negodue",
        "url": "https://commons.wikimedia.org/wiki/File:Ribollita_Siena.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "rigatoni-alla-gricia": {
      "steps": {
        "0": [fryingGuanciale]
      },
      "cover": {
        "file": "recepty/rigatoni-alla-gricia.webp",
        "alt": "Rigatoni s guanciale a pecorinem",
        "title": "Rigatoni Alla Gricia",
        "author": "Key West Wedding Photography",
        "url": "https://commons.wikimedia.org/wiki/File:Rigatoni_Alla_Gricia.jpg",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "risi-e-bisi": {
      "cover": {
        "file": "recepty/risi-e-bisi.webp",
        "alt": "Benátská rýže s hráškem",
        "title": "Risi-e-Bisi",
        "author": "Charles Haynes from Hobart, Australia",
        "url": "https://commons.wikimedia.org/wiki/File:Risi-e-Bisi.jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "risotto-alla-milanese": {
      "cover": {
        "file": "risotto-milanese.webp",
        "alt": "Milánské šafránové rizoto",
        "title": "Milánské šafránové rizoto",
        "author": "Luděk Budinský",
        "license": "Vlastní fotografie",
        "url": "https://cestovatel69.cz/cestovani/italie/kuchyne.html#fotky-recepty",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "rocciata-umbra": {
      "cover": {
        "file": "recepty/rocciata-umbra.webp",
        "alt": "Natočený jablečný závin po umbrijsku",
        "title": "Rocciata",
        "author": "myself",
        "url": "https://commons.wikimedia.org/wiki/File:Rocciata.JPG",
        "license": "CC BY-SA 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
        "changes": "Převedeno do WebP"
      }
    },
    "saltimbocca-alla-romana": {
      "steps": {
        "0": [
          {
            "file": "recepty/saltimbocca-alla-romana-krok-1-1.webp",
            "alt": "V této variantě se telecí maso s prosciuttem a šalvějí stáčí. V receptu plátky zůstávají naplocho.",
            "title": "Saltimbocca raw (1)",
            "author": "Fanny Schertzer",
            "url": "https://commons.wikimedia.org/wiki/File:Saltimbocca_raw_(1).jpg",
            "license": "CC BY 3.0",
            "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
            "changes": "Převedeno do WebP",
            "note": "V této variantě se telecí maso s prosciuttem a šalvějí stáčí. V receptu plátky zůstávají naplocho."
          }
        ],
        "1": [
          {
            "file": "recepty/saltimbocca-alla-romana-krok-2-1.webp",
            "alt": "Opečení smotaných plátků v pánvi. V receptu je necháváme naplocho.",
            "title": "Saltimbocca alla Romana",
            "author": "Alec Vuijlsteke",
            "url": "https://commons.wikimedia.org/wiki/File:Saltimbocca_alla_Romana.jpg",
            "license": "CC BY 2.0",
            "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
            "changes": "Převedeno do WebP",
            "note": "Opečení smotaných plátků v pánvi. V receptu je necháváme naplocho."
          }
        ]
      },
      "cover": {
        "file": "recepty/saltimbocca-alla-romana.webp",
        "alt": "Telecí plátky se šunkou a šalvějí",
        "title": "Saltimbocca alla romana (7123618999)",
        "author": "cyclonebill from Copenhagen, Denmark",
        "url": "https://commons.wikimedia.org/wiki/File:Saltimbocca_alla_romana_(7123618999).jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "sarde-a-beccafico": {
      "cover": {
        "file": "recepty/sarde-a-beccafico.webp",
        "alt": "Zapečené sardinkové závitky s rozinkami",
        "title": "Sarde a beccafico",
        "author": "franzconde from Amsterdam, The Netherlands",
        "url": "https://commons.wikimedia.org/wiki/File:Sarde_a_beccafico.jpg",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "sarde-in-saor": {
      "cover": {
        "file": "recepty/sarde-in-saor.webp",
        "alt": "Sardinky v sladkokyselé cibuli",
        "title": "Sarde in saor dans un restaurant vénitien (décembre 2022)",
        "author": "Benoît Prieur",
        "url": "https://commons.wikimedia.org/wiki/File:Sarde_in_saor_dans_un_restaurant_v%C3%A9nitien_(d%C3%A9cembre_2022).JPG",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "changes": "Převedeno do WebP"
      }
    },
    "scattone-molisano": {
      "cover": {
        "file": "recepty/scattone-molisano.webp",
        "alt": "Teplé těstoviny s červeným vínem",
        "title": "Scattone",
        "author": "Giannimeffe",
        "url": "https://commons.wikimedia.org/wiki/File:Scattone.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "schlutzkrapfen-spinaci": {
      "cover": {
        "file": "recepty/schlutzkrapfen-spinaci.webp",
        "alt": "Jihotyrolské žitné půlměsíce se špenátem",
        "title": "Schlutzkrapfen South Tyrol (3)",
        "author": "Benreis",
        "url": "https://commons.wikimedia.org/wiki/File:Schlutzkrapfen_South_Tyrol_(3).JPG",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "sciatt-valtellinesi": {
      "cover": {
        "file": "recepty/sciatt-valtellinesi.webp",
        "alt": "Smažené pohankové kuličky se sýrem",
        "title": "Sciatt Caldi su Letto di Rucola (1)",
        "author": "FakirNL",
        "url": "https://commons.wikimedia.org/wiki/File:Sciatt_Caldi_su_Letto_di_Rucola_(1).jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "scrippelle-mbusse": {
      "cover": {
        "file": "recepty/scrippelle-mbusse.webp",
        "alt": "Vaječné palačinky v kuřecím vývaru",
        "title": "Scrippelle mbusse",
        "author": "Franco aq",
        "url": "https://commons.wikimedia.org/wiki/File:Scrippelle_mbusse.jpg",
        "license": "Volné dílo",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Help:Public_domain",
        "changes": "Převedeno do WebP"
      }
    },
    "seadas-sarde": {
      "steps": {
        "1": [
          {
            "file": "recepty/seadas-sarde-krok-2-1.webp",
            "alt": "Domácí příprava sardinských sýrových taštiček.",
            "title": "Preparazione casalinga delle seadas",
            "author": "Japs 88",
            "url": "https://commons.wikimedia.org/wiki/File:Preparazione_casalinga_delle_seadas.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Domácí příprava sardinských sýrových taštiček."
          }
        ]
      },
      "cover": {
        "file": "recepty/seadas-sarde.webp",
        "alt": "Smažené sýrové placky s medem",
        "title": "Seadas",
        "author": "Terendo",
        "url": "https://commons.wikimedia.org/wiki/File:Seadas.JPG",
        "license": "Volné dílo",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Help:Public_domain",
        "changes": "Převedeno do WebP"
      }
    },
    "sfincione-palermitano": {
      "cover": {
        "file": "recepty/sfincione-palermitano.webp",
        "alt": "Nadýchaný palermský rajčatový koláč",
        "title": "Sfincione palermitano-2 (7837547128)",
        "author": "Rino Porrovecchio from Palermo, Italy",
        "url": "https://commons.wikimedia.org/wiki/File:Sfincione_palermitano-2_(7837547128).jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "smacafam-trentino": {
      "cover": {
        "file": "recepty/smacafam-trentino.webp",
        "alt": "Slaný tridentský koláč s klobásou",
        "title": "Smacafam",
        "author": "PachuliYo",
        "url": "https://commons.wikimedia.org/wiki/File:Smacafam.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "spaghetti-alla-carbonara": {
      "cover": {
        "file": "recepty/spaghetti-alla-carbonara.webp",
        "alt": "Špagety se žloutky, guanciale a pecorinem",
        "title": "Espaguetis carbonara",
        "author": "Javier Somoza",
        "url": "https://commons.wikimedia.org/wiki/File:Espaguetis_carbonara.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      },
      "steps": {
        "0": [{
          ...fryingGuanciale,
          note: 'Opečení guanciale v pánvi. Stejný postup je zachycený při vaření gricie.'
        }]
      }
    },
    "spaghetti-assassina": {
      "cover": {
        "file": "recepty/spaghetti-assassina.webp",
        "alt": "Pikantní špagety opečené v rajčatech",
        "title": "Spaghetti all’assassina, Bari",
        "author": "ScotInPuglia",
        "url": "https://commons.wikimedia.org/wiki/File:Spaghetti_all%E2%80%99assassina,_Bari.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "spaghetti-vongole-campania": {
      "cover": {
        "file": "recepty/spaghetti-vongole-campania.webp",
        "alt": "Špagety s mušlemi vongole",
        "title": "Spaghetti alle vongole",
        "author": "Flickr user: [2], retouched by AM",
        "url": "https://commons.wikimedia.org/wiki/File:Spaghetti_alle_vongole.jpg",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "stocco-mammolese": {
      "cover": {
        "file": "recepty/stocco-mammolese.webp",
        "alt": "Sušená treska na rajčatech s bramborami",
        "title": "Mammola - Stocco alla mammolese",
        "author": "The original uploader was Jacopo at Italian Wikipedia.",
        "url": "https://commons.wikimedia.org/wiki/File:Mammola_-_Stocco_alla_mammolese.jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "strauben-alto-adige": {
      "cover": {
        "file": "recepty/strauben-alto-adige.webp",
        "alt": "Smažené jihotyrolské spirály",
        "title": "01 Tiroler Strauben",
        "author": "Lungoleno",
        "url": "https://commons.wikimedia.org/wiki/File:01_Tiroler_Strauben.jpg",
        "license": "CC BY-SA 2.5",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
        "changes": "Převedeno do WebP"
      }
    },
    "strudel-di-mele-alto-adige": {
      "cover": {
        "file": "recepty/strudel-di-mele-alto-adige.webp",
        "alt": "Jihotyrolský jablečný závin",
        "title": "Apfelstrudel Egna",
        "author": "Adrian Michael",
        "url": "https://commons.wikimedia.org/wiki/File:Apfelstrudel_Egna.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "struncatura-acciughe": {
      "cover": {
        "file": "recepty/struncatura-acciughe.webp",
        "alt": "Tmavé těstoviny s ančovičkami a strouhankou",
        "title": "La struncatura",
        "author": "GioiaBellissimo",
        "url": "https://commons.wikimedia.org/wiki/File:La_struncatura.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "suppli-al-telefono": {
      "cover": {
        "file": "recepty/suppli-al-telefono.webp",
        "alt": "Římské smažené rýžové krokety s mozzarellou",
        "title": "Supplì al telefono",
        "author": "Krista",
        "url": "https://commons.wikimedia.org/wiki/File:Suppl%C3%AC_al_telefono.jpg",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "susumelle": {
      "cover": {
        "file": "recepty/susumelle.webp",
        "alt": "Medové kakaové pečivo s čokoládou",
        "title": "Susumelle calabrian cake",
        "author": "Rei Momo",
        "url": "https://commons.wikimedia.org/wiki/File:Susumelle_calabrian_cake.JPG",
        "license": "Volné dílo",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Help:Public_domain",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "taralli-pugliesi": {
      "cover": {
        "file": "recepty/taralli-pugliesi.webp",
        "alt": "Apulské slané kroužky s fenyklem",
        "title": "Taralli",
        "author": "Marco Leogrande",
        "url": "https://commons.wikimedia.org/wiki/File:Taralli.jpg",
        "license": "Volné dílo",
        "licenseUrl": "https://commons.wikimedia.org/wiki/Help:Public_domain",
        "changes": "Převedeno do WebP"
      }
    },
    "tegole-valdostane": {
      "cover": {
        "file": "recepty/tegole-valdostane.webp",
        "alt": "Tenké oříškové oplatky z Aosty",
        "title": "Tegole di Aosta 2",
        "author": "Patafisik",
        "url": "https://commons.wikimedia.org/wiki/File:Tegole_di_Aosta_2.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "tiella-barese": {
      "cover": {
        "file": "recepty/tiella-barese.webp",
        "alt": "Zapečená rýže, brambory a slávky",
        "title": "Patate riso e cozze",
        "author": "it: Markx89",
        "url": "https://commons.wikimedia.org/wiki/File:Patate_riso_e_cozze.jpg",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "tiramisu-treviso": {
      "steps": {
        "1": [
          {
            "file": "recepty/tiramisu-treviso-krok-2-1.webp",
            "alt": "Tiramisù v treviském stylu",
            "title": "Making Tiramisù at home 10",
            "author": "胡蘿蔔",
            "url": "https://commons.wikimedia.org/wiki/File:Making_Tiramis%C3%B9_at_home_10.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP"
          }
        ]
      },
      "cover": {
        "file": "recepty/tiramisu-treviso.webp",
        "alt": "Domácí tiramisù s kakaem.",
        "title": "Home-made tiramisu, november 2008",
        "author": "procristination",
        "url": "https://commons.wikimedia.org/wiki/File:Home-made_tiramisu,_november_2008.jpg",
        "license": "CC BY 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
        "changes": "Převedeno do WebP",
        "note": "Domácí tiramisù s kakaem."
      }
    },
    "tonnarelli-cacio-e-pepe": {
      "cover": {
        "file": "recepty/tonnarelli-cacio-e-pepe.webp",
        "alt": "Tonnarelli s pecorinem a pepřem",
        "title": "Tonnarelli cacio e pepe",
        "author": "Camelia.boban",
        "url": "https://commons.wikimedia.org/wiki/File:Tonnarelli_cacio_e_pepe.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "torcolo-di-san-costanzo": {
      "cover": {
        "file": "recepty/torcolo-di-san-costanzo.webp",
        "alt": "Perugijský kynutý věnec s anýzem",
        "title": "Torcolo san costanzo",
        "author": "cantalamessa",
        "url": "https://commons.wikimedia.org/wiki/File:Torcolo_san_costanzo.JPG",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
        "changes": "Převedeno do WebP"
      }
    },
    "torta-al-testo": {
      "steps": {
        "2": [
          {
            "file": "recepty/torta-al-testo-krok-3-1.webp",
            "alt": "Opékání placky na tradičním plochém tálu.",
            "title": "Crescia di Gubbio",
            "author": "Tostistefano",
            "url": "https://commons.wikimedia.org/wiki/File:Crescia_di_Gubbio.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Zmenšeno a převedeno do WebP",
            "note": "Opékání placky na tradičním plochém tálu."
          },
          {
            "file": "recepty/torta-al-testo-krok-3-2.webp",
            "alt": "Tradiční pečení umbrijských placek na vyhřátých tálech u ohně.",
            "title": "Torta al testo preparation",
            "author": "LepoRello",
            "url": "https://commons.wikimedia.org/wiki/File:Torta_al_testo_preparation.jpg",
            "license": "CC BY-SA 3.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
            "changes": "Převedeno do WebP",
            "note": "Tradiční pečení umbrijských placek na vyhřátých tálech u ohně."
          }
        ]
      },
      "cover": {
        "file": "recepty/torta-al-testo.webp",
        "alt": "Ukázka podávání placky se šunkou a sýrem.",
        "title": "Torta al testo ham cheese",
        "author": "LepoRello",
        "url": "https://commons.wikimedia.org/wiki/File:Torta_al_testo_ham_cheese.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP",
        "note": "Ukázka podávání placky se šunkou a sýrem."
      }
    },
    "torta-caprese": {
      "cover": {
        "file": "recepty/torta-caprese.webp",
        "alt": "Čokoládovo-mandlový dort z Capri",
        "title": "Torta Caprese",
        "author": "DinaBenedettoFerrandina",
        "url": "https://commons.wikimedia.org/wiki/File:Torta_Caprese.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "torta-pasqualina": {
      "cover": {
        "file": "recepty/torta-pasqualina.webp",
        "alt": "Velikonoční koláč s mangoldem a vejci",
        "title": "Torta pasqualina nel piatto",
        "author": "Roger469",
        "url": "https://commons.wikimedia.org/wiki/File:Torta_pasqualina_nel_piatto.jpg",
        "license": "CC BY-SA 3.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
        "changes": "Převedeno do WebP"
      }
    },
    "torta-sbrisolona": {
      "cover": {
        "file": "recepty/torta-sbrisolona.webp",
        "alt": "Mantovský drobivý mandlový koláč",
        "title": "Sbrisolona",
        "author": "ho visto nina volare",
        "url": "https://commons.wikimedia.org/wiki/File:Sbrisolona.jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "tortelli-di-zucca-mantovani": {
      "steps": {
        "2": [
          {
            "file": "recepty/tortelli-di-zucca-mantovani-krok-3-1.webp",
            "alt": "Výroba dýňových tortelli z rozváleného plátu těsta.",
            "title": "Tortelli di Zucca 2",
            "author": "MS-R / Michael S-R",
            "url": "https://commons.wikimedia.org/wiki/File:Tortelli_di_Zucca_2.jpg",
            "license": "CC BY-SA 2.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
            "changes": "Převedeno do WebP",
            "note": "Výroba dýňových tortelli z rozváleného plátu těsta."
          }
        ]
      },
      "cover": {
        "file": "recepty/tortelli-di-zucca-mantovani.webp",
        "alt": "Mantovské taštičky s dýní",
        "title": "Tortelli",
        "author": "Luca Vanzella from Milano, Italy",
        "url": "https://commons.wikimedia.org/wiki/File:Tortelli.jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "tortellini-in-brodo": {
      "steps": {
        "2": [
          {
            "file": "recepty/tortellini-in-brodo-krok-3-1.webp",
            "alt": "Tvarování a skládání čerstvých tortellin.",
            "title": "Making tortellini",
            "author": "Wittylama",
            "url": "https://commons.wikimedia.org/wiki/File:Making_tortellini.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Zmenšeno a převedeno do WebP",
            "note": "Tvarování a skládání čerstvých tortellin."
          },
          {
            "file": "recepty/tortellini-in-brodo-krok-3-2.webp",
            "alt": "Vytvarované tortellini připravené k vaření.",
            "title": "Tortellini sul tagliere",
            "author": "Angelo.Muratore",
            "url": "https://commons.wikimedia.org/wiki/File:Tortellini_sul_tagliere.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Vytvarované tortellini připravené k vaření."
          },
          {
            "file": "recepty/tortellini-in-brodo-krok-3-3.webp",
            "alt": "Ručně vytvarované boloňské tortellini před vařením ve vývaru.",
            "title": "Tortellini Bolognesi",
            "author": "Angelo.Muratore",
            "url": "https://commons.wikimedia.org/wiki/File:Tortellini_Bolognesi.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Ručně vytvarované boloňské tortellini před vařením ve vývaru."
          }
        ]
      },
      "cover": {
        "file": "recepty/tortellini-in-brodo.webp",
        "alt": "Masové tortellini ve vývaru",
        "title": "Tortellini in brodo Bologna",
        "author": "Nick.mon",
        "url": "https://commons.wikimedia.org/wiki/File:Tortellini_in_brodo_Bologna.jpg",
        "license": "CC0",
        "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "trofie-al-pesto": {
      "steps": {
        "1": [
          {
            "file": "recepty/trofie-al-pesto-krok-2-1.webp",
            "alt": "Janovské pesto utřené v tradičním mramorovém hmoždíři.",
            "title": "Pesto alla genovese",
            "author": "AlfonsoLucifredi",
            "url": "https://commons.wikimedia.org/wiki/File:Pesto_alla_genovese.jpg",
            "license": "CC BY-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "changes": "Převedeno do WebP",
            "note": "Janovské pesto utřené v tradičním mramorovém hmoždíři."
          }
        ]
      },
      "cover": {
        "file": "recepty/trofie-al-pesto.webp",
        "alt": "Na snímku jsou trofie s pestem. Recept přidává brambory a fazolky.",
        "title": "Trofie al pesto 06",
        "author": "Superchilum",
        "url": "https://commons.wikimedia.org/wiki/File:Trofie_al_pesto_06.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP",
        "note": "Na snímku jsou trofie s pestem. Recept přidává brambory a fazolky."
      }
    },
    "vincisgrassi-marchigiani": {
      "cover": {
        "file": "recepty/vincisgrassi-marchigiani.webp",
        "alt": "Vrstvené těstoviny s kuřecími játry",
        "title": "Vincisgrassi alla maceratese",
        "author": "Daniele La Monaca",
        "url": "https://commons.wikimedia.org/wiki/File:Vincisgrassi_alla_maceratese.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "vitello-tonnato-piemontese": {
      "cover": {
        "file": "recepty/vitello-tonnato-piemontese.webp",
        "alt": "Studené telecí s tuňákovou omáčkou",
        "title": "Vitello tonnato (7169906567)",
        "author": "cyclonebill from Copenhagen, Denmark",
        "url": "https://commons.wikimedia.org/wiki/File:Vitello_tonnato_(7169906567).jpg",
        "license": "CC BY-SA 2.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
        "changes": "Převedeno do WebP"
      }
    },
    "zelten-trentino": {
      "cover": {
        "file": "recepty/zelten-trentino.webp",
        "alt": "Tridentský koláč se sušeným ovocem",
        "title": "Zelten Trentino",
        "author": "DinaBenedettoFerrandina",
        "url": "https://commons.wikimedia.org/wiki/File:Zelten_Trentino.jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    },
    "zuppa-gallurese": {
      "cover": {
        "file": "recepty/zuppa-gallurese.webp",
        "alt": "Zapékaný chléb s vývarem a sýrem",
        "title": "Zuppa gallurese (01)",
        "author": "Gianni Careddu",
        "url": "https://commons.wikimedia.org/wiki/File:Zuppa_gallurese_(01).jpg",
        "license": "CC BY-SA 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
        "changes": "Převedeno do WebP"
      }
    },
    "zuppa-inglese-emiliana": {
      "cover": {
        "file": "recepty/zuppa-inglese-emiliana.webp",
        "alt": "Vrstvený vanilkovo-kakaový pohár",
        "title": "Zuppa inglese monoporzione",
        "author": "GastRomagna",
        "url": "https://commons.wikimedia.org/wiki/File:Zuppa_inglese_monoporzione.jpg",
        "license": "CC BY 4.0",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
        "changes": "Zmenšeno a převedeno do WebP"
      }
    }
  };

  for (const recipe of window.cookbook.recipes) {
    const entry = photos[recipe.id];
    if (!entry) continue;

    if (entry.cover) {
      recipe.image = entry.cover.file;
      recipe.imageCredit = {
        ...entry.cover,
        label: entry.cover.license === 'Vlastní fotografie' ? 'Vlastní fotografie' : 'Fotografie'
      };
    }

    for (const [index, pictures] of Object.entries(entry.steps || {})) {
      recipe.steps[Number(index)].photos = pictures;
    }
  }
})();
