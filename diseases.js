// Disease data
const diseaseData = {
    covid19: {
        name: "COVID-19",
        overview: "Coronavirus disease 2019 (COVID-19) is an infectious disease caused by the SARS-CoV-2 virus. Most people infected with the virus will experience mild to moderate respiratory illness and recover without requiring special treatment. However, some will become seriously ill and require medical attention.",
        symptoms: [
            "Fever or chills",
            "Cough",
            "Shortness of breath or difficulty breathing",
            "Fatigue",
            "Muscle or body aches",
            "Headache",
            "New loss of taste or smell",
            "Sore throat",
            "Congestion or runny nose",
            "Nausea or vomiting",
            "Diarrhea"
        ],
        causes: "COVID-19 is caused by the SARS-CoV-2 virus, which spreads primarily through droplets of saliva or discharge from the nose when an infected person coughs, sneezes, or talks.",
        treatment: "Treatment for COVID-19 depends on the severity of the disease. Mild cases can be managed at home with rest, hydration, and over-the-counter medications. Severe cases may require hospitalization, oxygen therapy, mechanical ventilation, or other advanced treatments.",
        prevention: [
            "Get vaccinated and stay up to date with COVID-19 vaccines",
            "Wear a well-fitting mask in public indoor settings",
            "Maintain physical distance from others",
            "Avoid crowds and poorly ventilated spaces",
            "Wash your hands frequently with soap and water or use hand sanitizer",
            "Cover coughs and sneezes",
            "Monitor your health daily"
        ],
        whoRecommendation: "The World Health Organization recommends a comprehensive approach to COVID-19 control including vaccination, public health and social measures, and maintaining essential health services.",
        whoLinks: [
            { text: "WHO COVID-19 Overview", url: "https://www.who.int/health-topics/coronavirus" },
            { text: "WHO COVID-19 Vaccines", url: "https://www.who.int/health-topics/coronavirus/COVID-19-vaccines" },
            { text: "WHO COVID-19 Treatment Guidelines", url: "https://www.who.int/publications/i/item/WHO-2019-nCoV-therapeutics-2021.2" }
        ]
    },
    diabetes: {
        name: "Diabetes",
        overview: "Diabetes is a chronic disease that occurs either when the pancreas does not produce enough insulin or when the body cannot effectively use the insulin it produces. Insulin is a hormone that regulates blood glucose.",
        symptoms: [
            "Frequent urination",
            "Increased thirst",
            "Constant hunger",
            "Unexplained weight loss",
            "Blurred vision",
            "Extreme fatigue",
            "Slow healing sores",
            "Frequent infections"
        ],
        causes: "The cause of diabetes varies by type. Type 1 diabetes is caused by an autoimmune reaction where the body's immune system attacks the insulin-producing beta cells in the pancreas. Type 2 diabetes is primarily caused by insulin resistance, where the body doesn't use insulin effectively.",
        treatment: "Diabetes treatment involves managing blood sugar levels through lifestyle changes (diet, exercise), monitoring blood sugar, and medications or insulin therapy as needed.",
        prevention: [
            "Maintain a healthy body weight",
            "Engage in regular physical activity (at least 30 minutes daily)",
            "Eat a healthy diet rich in fruits, vegetables, and whole grains",
            "Limit sugar and refined carbohydrates",
            "Avoid tobacco use",
            "Monitor blood pressure and cholesterol"
        ],
        whoRecommendation: "The World Health Organization recommends a combination of policy, environmental, and educational approaches to prevent and control diabetes, including promoting healthy diets and physical activity.",
        whoLinks: [
            { text: "WHO Diabetes Fact Sheet", url: "https://www.who.int/news-room/fact-sheets/detail/diabetes" },
            { text: "WHO Global Report on Diabetes", url: "https://www.who.int/publications/i/item/9789241565257" },
            { text: "WHO Diabetes Programme", url: "https://www.who.int/health-topics/diabetes" }
        ]
    },
    depression: {
        name: "Depression",
        overview: "Depression is a common mental disorder characterized by persistent sadness and a lack of interest or pleasure in previously rewarding or enjoyable activities. It can lead to a variety of emotional and physical problems and can decrease a person's ability to function at work and at home.",
        symptoms: [
            "Persistent sad, anxious, or 'empty' mood",
            "Feelings of hopelessness or pessimism",
            "Irritability, frustration, or restlessness",
            "Feelings of guilt, worthlessness, or helplessness",
            "Loss of interest or pleasure in hobbies and activities",
            "Decreased energy, fatigue, or feeling slowed down",
            "Difficulty concentrating, remembering, or making decisions",
            "Difficulty sleeping, early morning awakening, or oversleeping",
            "Changes in appetite or unplanned weight changes",
            "Thoughts of death or suicide"
        ],
        causes: "Depression is caused by a combination of genetic, biological, environmental, and psychological factors. It can be triggered by stressful life events, chronic medical conditions, or a family history of depression.",
        treatment: "Depression is among the most treatable of mental disorders. Between 80% and 90% of people with depression eventually respond well to treatment. Treatment options include psychotherapy (talk therapy), medications, or a combination of both.",
        prevention: [
            "Build strong social support networks",
            "Engage in regular physical activity",
            "Get adequate sleep on a regular schedule",
            "Eat a healthy diet and avoid alcohol",
            "Develop stress management and relaxation skills",
            "Seek help at the earliest signs of a problem"
        ],
        whoRecommendation: "The World Health Organization recommends increased investment in mental health, integration of mental health into primary care, and the development of community-based services to address depression and other mental disorders.",
        whoLinks: [
            { text: "WHO Depression Fact Sheet", url: "https://www.who.int/news-room/fact-sheets/detail/depression" },
            { text: "WHO Mental Health Action Plan", url: "https://www.who.int/publications/i/item/WHO-MSD-MHP-13.1" },
            { text: "WHO Suicide Prevention", url: "https://www.who.int/health-topics/suicide" }
        ]
    },
    malaria: {
        name: "Malaria",
        overview: "Malaria is a life-threatening disease caused by parasites that are transmitted to people through the bites of infected female Anopheles mosquitoes. It is preventable and curable.",
        symptoms: [
            "Fever and chills",
            "Headache",
            "Nausea and vomiting",
            "Muscle pain and fatigue",
            "Sweating",
            "Chest or abdominal pain",
            "Cough"
        ],
        causes: "Malaria is caused by Plasmodium parasites. The parasites are spread to people through the bites of infected female Anopheles mosquitoes. There are 5 parasite species that cause malaria in humans, and 2 of these species – P. falciparum and P. vivax – pose the greatest threat.",
        treatment: "Malaria is treated with prescription drugs to kill the parasite. The types of drugs and the length of treatment depend on the type of malaria parasite, the severity of symptoms, age, and pregnancy status.",
        prevention: [
            "Use insecticide-treated mosquito nets",
            "Indoor residual spraying with insecticides",
            "Antimalarial medicines for preventive treatment in high-risk groups",
            "Elimination of mosquito breeding sites",
            "Use of repellents and wearing protective clothing"
        ],
        whoRecommendation: "The World Health Organization recommends a comprehensive approach to malaria control including prompt diagnosis, effective treatment, and multiple prevention measures.",
        whoLinks: [
            { text: "WHO Malaria Fact Sheet", url: "https://www.who.int/news-room/fact-sheets/detail/malaria" },
            { text: "WHO Global Malaria Programme", url: "https://www.who.int/teams/global-malaria-programme" },
            { text: "WHO Malaria Vaccine Implementation", url: "https://www.who.int/news/item/06-10-2021-malaria-vaccine-who-recommendation" }
        ]
    }
};

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const diseaseCards = document.querySelectorAll('.disease-card');
const categoryCards = document.querySelectorAll('.category-card');
const modal = document.getElementById('disease-modal');
const closeModal = document.querySelector('.close-modal');
const diseaseDetails = document.querySelector('.disease-details');
const searchInput = document.getElementById('disease-search');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Open disease details modal
diseaseCards.forEach(card => {
    card.addEventListener('click', () => {
        const disease = card.getAttribute('data-disease');
        showDiseaseDetails(disease);
    });
});

// Filter by category
categoryCards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        filterDiseasesByCategory(category);
    });
});

// Close modal
closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Search functionality
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        const searchTerm = e.target.value.toLowerCase();
        searchDiseases(searchTerm);
    }
});

// Show disease details
function showDiseaseDetails(diseaseId) {
    const disease = diseaseData[diseaseId];
    
    if (!disease) return;
    
    let symptomsList = disease.symptoms.map(symptom => `<li>${symptom}</li>`).join('');
    let preventionList = disease.prevention.map(item => `<li>${item}</li>`).join('');
    let whoLinksList = disease.whoLinks.map(link => 
        `<a href="${link.url}" target="_blank" class="external-link">
            <i class="fas fa-external-link-alt"></i> ${link.text}
        </a>`
    ).join('');
    
    diseaseDetails.innerHTML = `
        <h2>${disease.name}</h2>
        
        <div class="disease-section">
            <h3><i class="fas fa-info-circle"></i> Overview</h3>
            <p>${disease.overview}</p>
        </div>
        
        <div class="disease-section">
            <h3><i class="fas fa-list-ul"></i> Symptoms</h3>
            <ul>${symptomsList}</ul>
        </div>
        
        <div class="disease-section">
            <h3><i class="fas fa-microscope"></i> Causes</h3>
            <p>${disease.causes}</p>
        </div>
        
        <div class="disease-section">
            <h3><i class="fas fa-pills"></i> Treatment</h3>
            <p>${disease.treatment}</p>
        </div>
        
        <div class="disease-section">
            <h3><i class="fas fa-shield-alt"></i> Prevention</h3>
            <ul>${preventionList}</ul>
        </div>
        
        <div class="disease-section">
            <h3><i class="fas fa-globe"></i> WHO Recommendations</h3>
            <div class="who-recommendation">
                <h4><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/World_Health_Organization_logo.svg/1200px-World_Health_Organization_logo.svg.png" alt="WHO Logo"> World Health Organization</h4>
                <p>${disease.whoRecommendation}</p>
            </div>
            <div class="external-links">
                ${whoLinksList}
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Filter diseases by category
function filterDiseasesByCategory(category) {
    // In a real application, this would filter the displayed diseases
    // For this demo, we'll just show an alert
    alert(`Filtering by ${category} diseases. In a real application, this would show only ${category} diseases.`);
}

// Search diseases
function searchDiseases(searchTerm) {
    // In a real application, this would search through the diseases
    // For this demo, we'll just show an alert
    alert(`Searching for: ${searchTerm}. In a real application, this would search through the diseases and display matching results.`);
}

// Simple scroll animation for elements
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});