// ========================================
// AI Literacy Training - Interactive Features
// ========================================

// Module Content Data
const moduleData = {
    1: {
        title: "What is AI?",
        slides: [
            {
                title: "Welcome to AI Literacy!",
                content: `
                    <h2>What is Artificial Intelligence?</h2>
                    <p>Artificial Intelligence (AI) is the simulation of human intelligence by machines. It's the technology that enables computers to think, learn, and make decisions.</p>
                    <div class="highlight-box">
                        <h3>🎯 Key Concept</h3>
                        <p>AI systems can perform tasks that typically require human intelligence, such as:</p>
                        <ul>
                            <li>Visual perception (seeing and understanding images)</li>
                            <li>Speech recognition (understanding spoken words)</li>
                            <li>Decision-making (choosing the best option)</li>
                            <li>Language translation (converting text between languages)</li>
                        </ul>
                    </div>
                `
            },
            {
                title: "Types of AI",
                content: `
                    <h2>Different Types of AI</h2>
                    <div class="interactive-demo">
                        <h3>🤖 Narrow AI (Weak AI)</h3>
                        <p>Designed to perform specific tasks like voice assistants, recommendation systems, or playing chess.</p>
                    </div>
                    <div class="interactive-demo">
                        <h3>🧠 General AI (Strong AI)</h3>
                        <p>A theoretical AI that could understand and learn any intellectual task that a human can. This doesn't exist yet!</p>
                    </div>
                    <div class="interactive-demo">
                        <h3>🚀 Super AI</h3>
                        <p>A hypothetical AI that would surpass human intelligence. This is still science fiction!</p>
                    </div>
                `
            },
            {
                title: "AI vs. Traditional Programming",
                content: `
                    <h2>How AI is Different</h2>
                    <p>Traditional programs follow specific rules written by programmers. AI systems learn patterns from data!</p>
                    <div class="highlight-box">
                        <h3>Traditional Programming:</h3>
                        <p>IF temperature > 30°C THEN display "It's hot!"</p>
                        <h3>AI Approach:</h3>
                        <p>The AI learns from thousands of examples and figures out patterns on its own!</p>
                    </div>
                `
            }
        ]
    },
    2: {
        title: "How AI Learns",
        slides: [
            {
                title: "Machine Learning Basics",
                content: `
                    <h2>How Does AI Learn?</h2>
                    <p>Machine Learning is the process by which AI systems improve through experience and data.</p>
                    <div class="interactive-demo">
                        <h3>📊 The Learning Process</h3>
                        <ol>
                            <li><strong>Data Collection:</strong> Gather lots of examples</li>
                            <li><strong>Training:</strong> AI finds patterns in the data</li>
                            <li><strong>Testing:</strong> Check if AI learned correctly</li>
                            <li><strong>Improvement:</strong> Adjust and retrain</li>
                        </ol>
                    </div>
                `
            },
            {
                title: "Types of Learning",
                content: `
                    <h2>Three Main Learning Methods</h2>
                    <div class="interactive-demo">
                        <h3>🏷️ Supervised Learning</h3>
                        <p>Learning from labeled examples - like a teacher showing you the right answers!</p>
                        <p><em>Example: Teaching AI to recognize cats by showing it pictures labeled "cat" or "not cat"</em></p>
                    </div>
                    <div class="interactive-demo">
                        <h3>🔍 Unsupervised Learning</h3>
                        <p>AI finds patterns on its own without labeled answers.</p>
                        <p><em>Example: Grouping customers by shopping behavior</em></p>
                    </div>
                    <div class="interactive-demo">
                        <h3>🎮 Reinforcement Learning</h3>
                        <p>Learning through trial and error with rewards and penalties.</p>
                        <p><em>Example: AI learning to play video games</em></p>
                    </div>
                `
            },
            {
                title: "Neural Networks",
                content: `
                    <h2>AI's Brain: Neural Networks</h2>
                    <p>Neural networks are inspired by how human brains work!</p>
                    <div class="highlight-box">
                        <h3>🧠 How They Work:</h3>
                        <ul>
                            <li>Made of layers of connected "neurons"</li>
                            <li>Each neuron processes information</li>
                            <li>They work together to recognize complex patterns</li>
                            <li>The more layers, the "deeper" the learning</li>
                        </ul>
                        <p><strong>Deep Learning</strong> uses neural networks with many layers!</p>
                    </div>
                `
            }
        ]
    },
    3: {
        title: "AI in Daily Life",
        slides: [
            {
                title: "AI All Around You",
                content: `
                    <h2>AI is Everywhere!</h2>
                    <p>You interact with AI more often than you think. Let's explore where!</p>
                    <div class="interactive-demo">
                        <h3>📱 Your Phone</h3>
                        <ul>
                            <li>Voice assistants (Siri, Google Assistant)</li>
                            <li>Face unlock technology</li>
                            <li>Autocorrect and predictive text</li>
                            <li>Photo organization and search</li>
                        </ul>
                    </div>
                `
            },
            {
                title: "AI in Entertainment",
                content: `
                    <h2>Entertainment & Social Media</h2>
                    <div class="interactive-demo">
                        <h3>🎬 Streaming Services</h3>
                        <p>Netflix, Spotify, and YouTube use AI to recommend what you might like!</p>
                    </div>
                    <div class="interactive-demo">
                        <h3>📸 Social Media</h3>
                        <p>AI powers filters, tags friends in photos, and curates your feed.</p>
                    </div>
                    <div class="interactive-demo">
                        <h3>🎮 Gaming</h3>
                        <p>AI controls non-player characters and adjusts difficulty.</p>
                    </div>
                `
            },
            {
                title: "AI Helping Society",
                content: `
                    <h2>AI Making a Difference</h2>
                    <div class="highlight-box">
                        <h3>🏥 Healthcare</h3>
                        <p>AI helps doctors diagnose diseases, discover new medicines, and analyze medical images.</p>
                        <h3>🌍 Environment</h3>
                        <p>AI monitors climate change, predicts natural disasters, and optimizes renewable energy.</p>
                        <h3>🚗 Transportation</h3>
                        <p>Self-driving cars, traffic management, and route optimization.</p>
                        <h3>🎓 Education</h3>
                        <p>Personalized learning, automated grading, and intelligent tutoring systems.</p>
                    </div>
                `
            }
        ]
    },
    4: {
        title: "AI Ethics & Bias",
        slides: [
            {
                title: "Why Ethics Matter",
                content: `
                    <h2>AI Ethics: The Important Questions</h2>
                    <p>As AI becomes more powerful, we need to think carefully about how we use it.</p>
                    <div class="highlight-box">
                        <h3>⚖️ Key Ethical Questions:</h3>
                        <ul>
                            <li>Is this AI fair to everyone?</li>
                            <li>Does it respect privacy?</li>
                            <li>Can we explain how it makes decisions?</li>
                            <li>Who is responsible if something goes wrong?</li>
                            <li>Does it benefit or harm society?</li>
                        </ul>
                    </div>
                `
            },
            {
                title: "Understanding Bias",
                content: `
                    <h2>AI Bias: A Critical Challenge</h2>
                    <p>AI systems can inherit and amplify human biases from their training data.</p>
                    <div class="interactive-demo">
                        <h3>🔍 What is Bias?</h3>
                        <p>Bias is unfair preference or prejudice. In AI, this means the system treats some groups differently than others.</p>
                        <h3>📊 How Bias Happens:</h3>
                        <ul>
                            <li><strong>Data Bias:</strong> Training data doesn't represent everyone equally</li>
                            <li><strong>Algorithm Bias:</strong> The AI design favors certain outcomes</li>
                            <li><strong>Human Bias:</strong> Creators' unconscious biases influence the AI</li>
                        </ul>
                    </div>
                `
            },
            {
                title: "Being a Responsible AI User",
                content: `
                    <h2>Your Role in Ethical AI</h2>
                    <div class="highlight-box">
                        <h3>✅ Best Practices:</h3>
                        <ul>
                            <li><strong>Question AI decisions:</strong> Don't blindly trust AI outputs</li>
                            <li><strong>Protect privacy:</strong> Be careful what data you share</li>
                            <li><strong>Recognize limitations:</strong> Understand what AI can and can't do</li>
                            <li><strong>Report problems:</strong> If you see biased or harmful AI, speak up</li>
                            <li><strong>Stay informed:</strong> Keep learning about AI developments</li>
                        </ul>
                    </div>
                `
            }
        ]
    },
    5: {
        title: "Future of AI",
        slides: [
            {
                title: "Emerging Technologies",
                content: `
                    <h2>The Future is Now!</h2>
                    <p>AI is evolving rapidly. Here are some exciting developments:</p>
                    <div class="interactive-demo">
                        <h3>🤖 Advanced Robotics</h3>
                        <p>Robots that can work alongside humans, helping in factories, homes, and dangerous environments.</p>
                    </div>
                    <div class="interactive-demo">
                        <h3>🧬 AI in Medicine</h3>
                        <p>Personalized treatments, drug discovery, and early disease detection.</p>
                    </div>
                    <div class="interactive-demo">
                        <h3>🌐 Quantum AI</h3>
                        <p>Combining quantum computing with AI for unprecedented problem-solving power!</p>
                    </div>
                `
            },
            {
                title: "Career Opportunities",
                content: `
                    <h2>AI Careers: Your Future</h2>
                    <div class="highlight-box">
                        <h3>💼 Exciting AI Career Paths:</h3>
                        <ul>
                            <li><strong>Machine Learning Engineer:</strong> Build and train AI models</li>
                            <li><strong>Data Scientist:</strong> Analyze data to find insights</li>
                            <li><strong>AI Ethics Specialist:</strong> Ensure AI is fair and responsible</li>
                            <li><strong>Robotics Engineer:</strong> Create intelligent robots</li>
                            <li><strong>AI Product Manager:</strong> Design AI-powered products</li>
                            <li><strong>Research Scientist:</strong> Discover new AI techniques</li>
                        </ul>
                    </div>
                `
            },
            {
                title: "Preparing for Tomorrow",
                content: `
                    <h2>How to Prepare</h2>
                    <div class="highlight-box">
                        <h3>🎯 Skills to Develop:</h3>
                        <ul>
                            <li><strong>Critical Thinking:</strong> Question and analyze AI systems</li>
                            <li><strong>Programming:</strong> Learn languages like Python</li>
                            <li><strong>Mathematics:</strong> Statistics and linear algebra are fundamental</li>
                            <li><strong>Ethics:</strong> Understand responsible AI development</li>
                            <li><strong>Communication:</strong> Explain AI to non-technical people</li>
                            <li><strong>Creativity:</strong> Imagine new AI applications</li>
                        </ul>
                    </div>
                    <p><strong>Remember:</strong> AI won't replace humans, but humans who use AI will replace those who don't!</p>
                `
            }
        ]
    },
    6: {
        title: "Critical AI Thinking",
        slides: [
            {
                title: "Evaluating AI Information",
                content: `
                    <h2>Think Critically About AI</h2>
                    <p>Not everything you hear about AI is accurate. Learn to evaluate information!</p>
                    <div class="interactive-demo">
                        <h3>🤔 Questions to Ask:</h3>
                        <ul>
                            <li>Where did this information come from?</li>
                            <li>Is the source reliable and expert?</li>
                            <li>What evidence supports this claim?</li>
                            <li>Could this be exaggerated or misleading?</li>
                            <li>What are alternative perspectives?</li>
                        </ul>
                    </div>
                `
            },
            {
                title: "AI Myths vs. Reality",
                content: `
                    <h2>Common Misconceptions</h2>
                    <div class="interactive-demo">
                        <h3>❌ Myth: AI will take over the world</h3>
                        <p>✅ Reality: Current AI is narrow and designed for specific tasks. General AI that matches human intelligence doesn't exist yet.</p>
                    </div>
                    <div class="interactive-demo">
                        <h3>❌ Myth: AI is always objective and fair</h3>
                        <p>✅ Reality: AI can have biases based on training data and design choices.</p>
                    </div>
                    <div class="interactive-demo">
                        <h3>❌ Myth: AI will eliminate all jobs</h3>
                        <p>✅ Reality: AI creates new jobs while transforming existing ones. Humans remain essential!</p>
                    </div>
                `
            },
            {
                title: "Being AI Literate",
                content: `
                    <h2>Congratulations! You're AI Literate!</h2>
                    <div class="highlight-box">
                        <h3>🎓 What You've Learned:</h3>
                        <ul>
                            <li>✅ What AI is and how it works</li>
                            <li>✅ How AI learns from data</li>
                            <li>✅ Where AI appears in daily life</li>
                            <li>✅ The importance of AI ethics</li>
                            <li>✅ Future opportunities in AI</li>
                            <li>✅ How to think critically about AI</li>
                        </ul>
                    </div>
                    <p><strong>Keep learning, stay curious, and use AI responsibly!</strong></p>
                `
            }
        ]
    }
};

// Quiz Questions
const quizQuestions = [
    {
        question: "What is Artificial Intelligence?",
        options: [
            "A video game",
            "The simulation of human intelligence by machines",
            "A type of robot",
            "A programming language"
        ],
        correct: 1,
        explanation: "AI is the simulation of human intelligence processes by machines, especially computer systems."
    },
    {
        question: "Which type of AI exists today?",
        options: [
            "Super AI",
            "General AI (Strong AI)",
            "Narrow AI (Weak AI)",
            "None of the above"
        ],
        correct: 2,
        explanation: "Narrow AI is designed to perform specific tasks and is what we currently have. General AI and Super AI don't exist yet!"
    },
    {
        question: "What is supervised learning?",
        options: [
            "Learning without any data",
            "Learning from labeled examples",
            "Learning by watching videos",
            "Learning without computers"
        ],
        correct: 1,
        explanation: "Supervised learning uses labeled data where the AI is shown examples with correct answers."
    },
    {
        question: "Which is NOT an example of AI in daily life?",
        options: [
            "Voice assistants like Siri",
            "Movie recommendations on Netflix",
            "A regular calculator",
            "Face unlock on your phone"
        ],
        correct: 2,
        explanation: "A regular calculator follows programmed rules and doesn't use AI. The others all use AI to learn and adapt!"
    },
    {
        question: "What is AI bias?",
        options: [
            "When AI prefers certain colors",
            "When AI runs slowly",
            "When AI unfairly treats some groups differently",
            "When AI makes mistakes"
        ],
        correct: 2,
        explanation: "AI bias occurs when the system treats some groups unfairly, often due to biased training data."
    },
    {
        question: "What should you do when using AI?",
        options: [
            "Trust everything AI says without question",
            "Never use AI at all",
            "Think critically and question AI decisions",
            "Only use AI for games"
        ],
        correct: 2,
        explanation: "It's important to think critically about AI outputs and not blindly trust them!"
    },
    {
        question: "What powers recommendation systems on platforms like YouTube?",
        options: [
            "Random selection",
            "Human editors choosing for everyone",
            "AI analyzing your viewing patterns",
            "Alphabetical order"
        ],
        correct: 2,
        explanation: "AI analyzes your watching habits and patterns to recommend content you might enjoy!"
    },
    {
        question: "Which skill is important for working with AI in the future?",
        options: [
            "Only memorizing facts",
            "Critical thinking and ethics",
            "Ignoring technology",
            "Following rules without question"
        ],
        correct: 1,
        explanation: "Critical thinking and understanding ethics are crucial for developing and using AI responsibly!"
    }
];

// Global Variables
let currentModule = null;
let currentSlide = 0;
let quizCurrentQuestion = 0;
let quizScore = 0;
let quizAnswers = [];

// ========================================
// Module Functions
// ========================================

function scrollToModules() {
    document.getElementById('modules').scrollIntoView({ behavior: 'smooth' });
}

function openModule(moduleId) {
    currentModule = moduleId;
    currentSlide = 0;
    const modal = document.getElementById('moduleModal');
    modal.style.display = 'block';
    displaySlide();
}

function closeModule() {
    const modal = document.getElementById('moduleModal');
    modal.style.display = 'none';
    currentModule = null;
    currentSlide = 0;
}

function displaySlide() {
    if (!currentModule) return;

    const module = moduleData[currentModule];
    const slide = module.slides[currentSlide];
    const contentDiv = document.getElementById('moduleContent');

    contentDiv.innerHTML = `
        <div class="slide">
            <small style="color: #6B46C1;">Slide ${currentSlide + 1} of ${module.slides.length}</small>
            ${slide.content}
        </div>
    `;

    // Update navigation buttons
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const completeBtn = document.getElementById('completeBtn');

    prevBtn.style.display = currentSlide === 0 ? 'none' : 'inline-block';

    if (currentSlide === module.slides.length - 1) {
        nextBtn.style.display = 'none';
        completeBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        completeBtn.style.display = 'none';
    }
}

function nextSlide() {
    if (!currentModule) return;
    const module = moduleData[currentModule];
    if (currentSlide < module.slides.length - 1) {
        currentSlide++;
        displaySlide();
    }
}

function previousSlide() {
    if (currentSlide > 0) {
        currentSlide--;
        displaySlide();
    }
}

function completeModule() {
    if (!currentModule) return;

    // Update progress bar
    const progressBar = document.getElementById(`progress-${currentModule}`);
    progressBar.style.width = '100%';

    // Save progress to localStorage
    localStorage.setItem(`module-${currentModule}-complete`, 'true');

    // Close modal
    closeModule();

    // Show completion message
    alert('🎉 Congratulations! You\'ve completed this module!');
}

// ========================================
// Quiz Functions
// ========================================

function startQuiz() {
    quizCurrentQuestion = 0;
    quizScore = 0;
    quizAnswers = [];
    displayQuestion();
}

function displayQuestion() {
    const quizContent = document.getElementById('quizContent');
    const question = quizQuestions[quizCurrentQuestion];

    quizContent.innerHTML = `
        <div class="quiz-question">
            <p style="color: #6B46C1; margin-bottom: 1rem;">Question ${quizCurrentQuestion + 1} of ${quizQuestions.length}</p>
            <h4>${question.question}</h4>
            <div class="quiz-options">
                ${question.options.map((option, index) => `
                    <div class="quiz-option" onclick="selectAnswer(${index})" id="option-${index}">
                        ${option}
                    </div>
                `).join('')}
            </div>
        </div>
        <div class="quiz-navigation">
            <button class="nav-btn" onclick="submitAnswer()" id="submitBtn" style="display:none;">Submit Answer</button>
            <button class="nav-btn" onclick="nextQuestion()" id="nextQuizBtn" style="display:none;">Next Question →</button>
        </div>
    `;
}

function selectAnswer(index) {
    // Remove previous selections
    document.querySelectorAll('.quiz-option').forEach(opt => {
        opt.classList.remove('selected');
    });

    // Mark selected
    document.getElementById(`option-${index}`).classList.add('selected');
    quizAnswers[quizCurrentQuestion] = index;

    // Show submit button
    document.getElementById('submitBtn').style.display = 'inline-block';
}

function submitAnswer() {
    const question = quizQuestions[quizCurrentQuestion];
    const selectedAnswer = quizAnswers[quizCurrentQuestion];

    // Disable all options
    document.querySelectorAll('.quiz-option').forEach(opt => {
        opt.style.pointerEvents = 'none';
    });

    // Show correct/incorrect
    document.querySelectorAll('.quiz-option').forEach((opt, index) => {
        if (index === question.correct) {
            opt.classList.add('correct');
        } else if (index === selectedAnswer) {
            opt.classList.add('incorrect');
        }
    });

    // Update score
    if (selectedAnswer === question.correct) {
        quizScore++;
    }

    // Show explanation
    const quizContent = document.getElementById('quizContent');
    quizContent.innerHTML += `
        <div class="highlight-box" style="margin-top: 1rem;">
            <h4>💡 Explanation</h4>
            <p>${question.explanation}</p>
        </div>
    `;

    // Hide submit, show next
    document.getElementById('submitBtn').style.display = 'none';
    document.getElementById('nextQuizBtn').style.display = 'inline-block';
}

function nextQuestion() {
    quizCurrentQuestion++;

    if (quizCurrentQuestion < quizQuestions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    const percentage = Math.round((quizScore / quizQuestions.length) * 100);

    document.getElementById('quizContent').style.display = 'none';
    const resultsDiv = document.getElementById('quizResults');
    resultsDiv.style.display = 'block';

    document.getElementById('scorePercentage').textContent = percentage + '%';

    let message = '';
    if (percentage >= 90) {
        message = '🌟 Outstanding! You\'re an AI expert!';
    } else if (percentage >= 70) {
        message = '🎉 Great job! You have strong AI literacy!';
    } else if (percentage >= 50) {
        message = '👍 Good effort! Review the modules to improve!';
    } else {
        message = '📚 Keep learning! Go through the modules again!';
    }

    document.getElementById('scoreMessage').textContent = `You scored ${quizScore} out of ${quizQuestions.length}. ${message}`;
}

function restartQuiz() {
    document.getElementById('quizContent').style.display = 'block';
    document.getElementById('quizResults').style.display = 'none';
    startQuiz();
}

// ========================================
// Initialize on Load
// ========================================

window.addEventListener('load', () => {
    // Load saved progress
    for (let i = 1; i <= 6; i++) {
        if (localStorage.getItem(`module-${i}-complete`) === 'true') {
            const progressBar = document.getElementById(`progress-${i}`);
            if (progressBar) {
                progressBar.style.width = '100%';
            }
        }
    }

    // Close modal when clicking outside
    window.onclick = function(event) {
        const modal = document.getElementById('moduleModal');
        if (event.target === modal) {
            closeModal();
        }
    };
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
