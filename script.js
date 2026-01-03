        document.addEventListener('DOMContentLoaded', function() {
            // Éléments DOM
            const planetsGrid = document.getElementById('planets-grid');
            const planetDetails = document.getElementById('planet-details');
            const searchInput = document.getElementById('search-input');
            const searchBtn = document.getElementById('search-btn');
            const loader = document.getElementById('loader');
            const errorMessage = document.getElementById('error-message');
            const noResults = document.getElementById('no-results');
            
            // Données des planètes (simulées car l'API libre pour toutes les planètes n'existe pas)
            const planetsData = [
                {
                    name: "Mercure",
                    type: "Planète tellurique",
                    description: "La plus petite et la plus proche planète du Soleil. Elle n'a pratiquement pas d'atmosphère et présente de grands écarts de température.",
                    image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    facts: {
                        "Distance du Soleil": "57,9 millions km",
                        "Diamètre": "4 879 km",
                        "Température": "-173°C à 427°C",
                        "Période orbitale": "88 jours terrestres",
                        "Satellites naturels": "0",
                        "Découverte": "Antiquité"
                    }
                },
                {
                    name: "Vénus",
                    type: "Planète tellurique",
                    description: "Deuxième planète du Système solaire. Elle est similaire à la Terre par sa taille mais possède une atmosphère toxique composée principalement de CO2.",
                    image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    facts: {
                        "Distance du Soleil": "108,2 millions km",
                        "Diamètre": "12 104 km",
                        "Température": "462°C en moyenne",
                        "Période orbitale": "225 jours terrestres",
                        "Satellites naturels": "0",
                        "Découverte": "Antiquité"
                    }
                },
                {
                    name: "Terre",
                    type: "Planète tellurique",
                    description: "La troisième planète du Système solaire. C'est la seule planète connue pour abriter la vie. Elle possède un satellite naturel, la Lune.",
                    image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    facts: {
                        "Distance du Soleil": "149,6 millions km",
                        "Diamètre": "12 742 km",
                        "Température": "-88°C à 58°C",
                        "Période orbitale": "365,25 jours",
                        "Satellites naturels": "1 (La Lune)",
                        "Âge": "4,54 milliards d'années"
                    }
                },
                {
                    name: "Mars",
                    type: "Planète tellurique",
                    description: "La quatrième planète du Système solaire. Surnommée la 'planète rouge' en raison de l'oxyde de fer présent à sa surface.",
                    image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    facts: {
                        "Distance du Soleil": "227,9 millions km",
                        "Diamètre": "6 779 km",
                        "Température": "-87°C à -5°C",
                        "Période orbitale": "687 jours terrestres",
                        "Satellites naturels": "2 (Phobos et Deimos)",
                        "Atmosphère": "Très fine, CO2 à 95%"
                    }
                },
                {
                    name: "Jupiter",
                    type: "Géante gazeuse",
                    description: "La plus grande planète du Système solaire. C'est une géante gazeuse principalement composée d'hydrogène et d'hélium.",
                    image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    facts: {
                        "Distance du Soleil": "778,5 millions km",
                        "Diamètre": "139 820 km",
                        "Température": "-108°C en moyenne",
                        "Période orbitale": "11,86 années terrestres",
                        "Satellites naturels": "79 connus",
                        "Particularité": "Grande Tache Rouge"
                    }
                },
                {
                    name: "Saturne",
                    type: "Géante gazeuse",
                    description: "Sixième planète du Système solaire. Elle est célèbre pour ses anneaux spectaculaires composés de glace et de poussière.",
                    image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    facts: {
                        "Distance du Soleil": "1,43 milliards km",
                        "Diamètre": "116 460 km",
                        "Température": "-139°C en moyenne",
                        "Période orbitale": "29,46 années terrestres",
                        "Satellites naturels": "82 connus",
                        "Particularité": "Anneaux visibles"
                    }
                },
                {
                    name: "Uranus",
                    type: "Géante de glace",
                    description: "Septième planète du Système solaire. Elle est inclinée sur le côté, ce qui lui donne des saisons extrêmes.",
                    image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    facts: {
                        "Distance du Soleil": "2,87 milliards km",
                        "Diamètre": "50 724 km",
                        "Température": "-197°C en moyenne",
                        "Période orbitale": "84 années terrestres",
                        "Satellites naturels": "27 connus",
                        "Découverte": "1781 par William Herschel"
                    }
                },
                {
                    name: "Neptune",
                    type: "Géante de glace",
                    description: "Huitième et dernière planète du Système solaire. C'est la planète la plus venteuse avec des rafales pouvant atteindre 2 100 km/h.",
                    image: "https://images.unsplash.com/photo-1614313913007-2b4ae8ce32d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
                    facts: {
                        "Distance du Soleil": "4,5 milliards km",
                        "Diamètre": "49 244 km",
                        "Température": "-201°C en moyenne",
                        "Période orbitale": "164,8 années terrestres",
                        "Satellites naturels": "14 connus",
                        "Découverte": "1846"
                    }
                }
            ];
            
            // Initialisation - afficher toutes les planètes
            displayPlanets(planetsData);
            
            // Recherche de planètes
            searchBtn.addEventListener('click', performSearch);
            searchInput.addEventListener('keyup', function(event) {
                if (event.key === 'Enter') {
                    performSearch();
                }
            });
            
            function performSearch() {
                const searchTerm = searchInput.value.trim().toLowerCase();
                
                if (searchTerm === '') {
                    displayPlanets(planetsData);
                    noResults.style.display = 'none';
                    return;
                }
                
                const filteredPlanets = planetsData.filter(planet => 
                    planet.name.toLowerCase().includes(searchTerm) ||
                    planet.type.toLowerCase().includes(searchTerm) ||
                    planet.description.toLowerCase().includes(searchTerm)
                );
                
                if (filteredPlanets.length > 0) {
                    displayPlanets(filteredPlanets);
                    noResults.style.display = 'none';
                } else {
                    planetsGrid.innerHTML = '';
                    noResults.style.display = 'block';
                }
                
                planetDetails.style.display = 'none';
            }
            
            // Afficher les planètes dans la grille
            function displayPlanets(planets) {
                planetsGrid.innerHTML = '';
                
                planets.forEach(planet => {
                    const planetCard = document.createElement('div');
                    planetCard.className = 'planet-card';
                    planetCard.innerHTML = `
                        <div class="planet-image" style="background-image: linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.6)), url('${planet.image}')">
                            <div class="planet-name">${planet.name}</div>
                        </div>
                        <div class="planet-info">
                            <div class="planet-type">${planet.type}</div>
                            <div class="planet-desc">${planet.description}</div>
                        </div>
                    `;
                    
                    planetCard.addEventListener('click', () => showPlanetDetails(planet));
                    planetsGrid.appendChild(planetCard);
                });
            }
            
            // Afficher les détails d'une planète
            function showPlanetDetails(planet) {
                let factsHTML = '';
                for (const [key, value] of Object.entries(planet.facts)) {
                    factsHTML += `
                        <div class="fact-item">
                            <div class="fact-label">${key}</div>
                            <div class="fact-value">${value}</div>
                        </div>
                    `;
                }
                
                planetDetails.innerHTML = `
                    <div class="details-header">
                        <h2 class="details-title">${planet.name}</h2>
                        <button class="close-details" id="close-details"><i class="fas fa-times"></i></button>
                    </div>
                    <div class="details-content">
                        <div class="planet-img-large" style="background-image: url('${planet.image}')"></div>
                        <div class="planet-facts">
                            <div>
                                <div class="fact-item">
                                    <div class="fact-label">Type</div>
                                    <div class="fact-value">${planet.type}</div>
                                </div>
                                ${factsHTML}
                            </div>
                            <div class="fact-item">
                                <div class="fact-label">Description</div>
                                <div class="fact-value">${planet.description}</div>
                            </div>
                        </div>
                    </div>
                `;
                
                planetDetails.style.display = 'block';
                
                // Faire défiler jusqu'aux détails
                planetDetails.scrollIntoView({ behavior: 'smooth' });
                
                // Gérer la fermeture des détails
                document.getElementById('close-details').addEventListener('click', () => {
                    planetDetails.style.display = 'none';
                });
            }
            
            // Simuler le chargement de données depuis une API
            function fetchPlanetsData() {
                loader.style.display = 'block';
                errorMessage.style.display = 'none';
                
                // Simuler un appel API
                setTimeout(() => {
                    loader.style.display = 'none';
                    // Dans une vraie application, on traiterait la réponse de l'API ici
                }, 1500);
            }
            
            // Initialiser le chargement des données
            fetchPlanetsData();
        });