// ============================================
// JSON SERVER ТОХИРГОО
// ============================================

// JSON Server-ийн хаяг (backend сервер)
// Энэ хаяг дээр хэрэглэгчдийн мэдээлэл хадгалагдана
const API_URL = 'http://localhost:3000';

// Одоо нэвтэрсэн хэрэглэгчийн мэдээллийг хадгалах хувьсагч
// Анхдагч утга нь null (хэн ч нэвтрээгүй гэсэн үг)
let currentUser = null;

// ============================================
// ХУУДАС АЧААЛАГДАХ ҮЕД
// ============================================

// window.onload нь хуудас бүрэн ачаалагдсаны дараа ажиллана
window.onload = function() {
    // Өмнө нэвтэрсэн хэрэглэгч байгаа эсэхийг шалгах
    checkCurrentUser();
};

// ============================================
// ОДООГИЙН ХЭРЭГЛЭГЧИЙГ ШАЛГАХ
// ============================================

// Өмнө нэвтэрсэн хэрэглэгч sessionStorage-д хадгалагдсан эсэхийг шалгах
async function checkCurrentUser() {
    // sessionStorage-с хэрэглэгчийн мэдээллийг авах
    const savedUser = sessionStorage.getItem('currentUser');
    
    // Хэрэв хэрэглэгчийн мэдээлэл байвал
    if (savedUser) {
        // JSON текстийг объект болгон хөрвүүлэх
        currentUser = JSON.parse(savedUser);
        
        // Тавтай морил хуудас харуулах
        showWelcomePage();
    }
}

// ============================================
// СЕРВЕРТЭЙ ХАРИЛЦАХ ФУНКЦУУД
// ============================================

// JSON Server-ээс бүх хэрэглэгчдийг авах функц
async function getUsers() {
    try {
        // Серверт GET request илгээх
        const response = await fetch(`${API_URL}/users`);
        
        // Хариуг JSON болгон хөрвүүлж буцаах
        return await response.json();
    } catch (error) {
        // Алдаа гарвал console дээр хэвлэх
        console.error('Сервертэй холбогдох алдаа:', error);
        
        // Хэрэглэгчид алдааны мессеж харуулах
        showMessage('login', 'Серверт холбогдож чадсангүй!', 'error');
        
        // Хоосон жагсаалт буцаах
        return [];
    }
}

// JSON Server-т шинэ хэрэглэгч нэмэх функц
async function addUser(user) {
    try {
        // Серверт POST request илгээх (шинэ хэрэглэгч нэмэх)
        const response = await fetch(`${API_URL}/users`, {
            method: 'POST', // POST метод ашиглах
            headers: {
                'Content-Type': 'application/json' // JSON өгөгдөл илгээж байгааг мэдэгдэх
            },
            body: JSON.stringify(user) // Хэрэглэгчийн мэдээллийг JSON болгох
        });
        
        // Серверийн хариуг буцаах
        return await response.json();
    } catch (error) {
        // Алдаа гарвал console дээр хэвлэх
        console.error('Хэрэглэгч нэмэх алдаа:', error);
        
        // null утга буцаах
        return null;
    }
}

// ============================================
// ФОРМ СОЛИХ ФУНКЦ
// ============================================

// Өөр форм руу шилжих функц
// formName параметр нь 'login', 'register', 'forgot' гэсэн утгуудыг авна
function showForm(formName) {
    // Бүх форм контейнеруудыг олох
    const forms = document.querySelectorAll('.form-container');
    
    // Бүх формоос 'active' классыг арилгах (бүгдийг нуух)
    forms.forEach(form => form.classList.remove('active'));
    
    // Аль формыг харуулахыг шалгах
    if (formName === 'login') {
        // Нэвтрэх формыг харуулах
        document.getElementById('loginForm').classList.add('active');
    } else if (formName === 'register') {
        // Бүртгүүлэх формыг харуулах
        document.getElementById('registerForm').classList.add('active');
    } else if (formName === 'forgot') {
        // Нууц үг сэргээх формыг харуулах
        document.getElementById('forgotForm').classList.add('active');
    }
    
    // Бүх мессежийг арилгах
    clearMessages();
}

// ============================================
// МЕССЕЖ ХАРУУЛАХ ФУНКЦУУД
// ============================================

// Хэрэглэгчид мессеж харуулах функц
// formId - аль формд мессеж харуулах ('login', 'register', 'forgot')
// message - харуулах мессежийн текст
// type - мессежийн төрөл ('success' эсвэл 'error')
function showMessage(formId, message, type) {
    // Тухайн формын мессеж элементийг олох
    const messageEl = document.getElementById(formId + 'Message');
    
    // Мессежийн текстийг тохируулах
    messageEl.textContent = message;
    
    // Мессежийн классыг тохируулах ('message success' эсвэл 'message error')
    messageEl.className = 'message ' + type;
    
    // Мессежийг харуулах
    messageEl.style.display = 'block';
}

// Бүх мессежийг нуух функц
function clearMessages() {
    // Бүх мессеж элементүүдийг олох
    const messages = document.querySelectorAll('.message');
    
    // Бүх мессежийг нуух
    messages.forEach(msg => msg.style.display = 'none');
}

// ============================================
// БҮРТГҮҮЛЭХ ФУНКЦ
// ============================================

// Бүртгүүлэх формыг боловсруулах функц
async function handleRegister(event) {
    // Формын анхдагч үйлдлийг зогсоох (хуудас дахин ачаалагдахаас сэргийлэх)
    event.preventDefault();
    
    // Формын input талбаруудын утгыг авах
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;
    
    // Нууц үг хоёр талбарт ижил байгаа эсэхийг шалгах
    if (password !== confirmPassword) {
        // Хэрэв таарахгүй бол алдааны мессеж харуулах
        showMessage('register', 'Нууц үг таарахгүй байна!', 'error');
        return; // Функцийг зогсоох
    }
    
    // Серверээс бүх хэрэглэгчдийг татах
    const users = await getUsers();
    
    // И-мэйл аль хэдийн бүртгэлтэй эсэхийг шалгах
    const existingUser = users.find(u => u.email === email);
    
    // Хэрэв ижил и-мэйлтэй хэрэглэгч байвал
    if (existingUser) {
        // Алдааны мессеж харуулах
        showMessage('register', 'Энэ и-мэйл хаяг аль хэдийн бүртгэлтэй байна!', 'error');
        return; // Функцийг зогсоох
    }
    
    // Шинэ хэрэглэгчийн объект үүсгэх
    const newUser = {
        name,      // Хэрэглэгчийн нэр
        email,     // И-мэйл хаяг
        password   // Нууц үг
    };
    
    // Серверт шинэ хэрэглэгчийг илгээх
    const result = await addUser(newUser);
    
    // Хэрэв амжилттай нэмэгдсэн бол
    if (result) {
        // Амжилттай мессеж харуулах
        showMessage('register', 'Амжилттай бүртгэгдлээ! Нэвтэрч орно уу.', 'success');
        
        // 1.5 секундын дараа нэвтрэх хуудас руу шилжих
        setTimeout(() => {
            showForm('login');
        }, 1500);
    } else {
        // Алдаа гарсан бол алдааны мессеж харуулах
        showMessage('register', 'Бүртгэл амжилтгүй боллоо!', 'error');
    }
}

// ============================================
// НЭВТРЭХ ФУНКЦ
// ============================================

// Нэвтрэх формыг боловсруулах функц
async function handleLogin(event) {
    // Формын анхдагч үйлдлийг зогсоох
    event.preventDefault();
    
    // Формын input талбаруудын утгыг авах
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    // Серверээс бүх хэрэглэгчдийг татах
    const users = await getUsers();
    
    // И-мэйл болон нууц үг таарч байгаа хэрэглэгчийг хайх
    const user = users.find(u => u.email === email && u.password === password);
    
    // Хэрэв хэрэглэгч олдвол
    if (user) {
        // Одоогийн хэрэглэгчийг тохируулах (зөвхөн шаардлагатай мэдээллийг хадгалах)
        currentUser = { 
            id: user.id,       // Хэрэглэгчийн ID
            name: user.name,   // Хэрэглэгчийн нэр
            email: user.email  // И-мэйл хаяг
        };
        
        // Хэрэглэгчийн мэдээллийг sessionStorage-д хадгалах
        // (Хуудас refresh хийсэн ч хэрэглэгч нэвтэрсэн хэвээр үлдэнэ)
        sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Тавтай морил хуудас руу шилжих
        showWelcomePage();
    } else {
        // Хэрэв хэрэглэгч олдоогүй бол алдааны мессеж харуулах
        showMessage('login', 'И-мэйл эсвэл нууц үг буруу байна!', 'error');
    }
}

// ============================================
// НУУЦ ҮГ МАРТСАН ФУНКЦ
// ============================================

// Нууц үг сэргээх формыг боловсруулах функц
async function handleForgotPassword(event) {
    // Формын анхдагч үйлдлийг зогсоох
    event.preventDefault();
    
    // И-мэйл хаягийг авах
    const email = document.getElementById('forgotEmail').value;
    
    // Серверээс бүх хэрэглэгчдийг татах
    const users = await getUsers();
    
    // И-мэйл хаягаар хэрэглэгчийг хайх
    const user = users.find(u => u.email === email);
    
    // Хэрэв хэрэглэгч олдвол
    if (user) {
        // Нууц үгийг харуулах (жинхэнэ систем дээр энэ нь аюулгүй биш!)
        // Жинхэнэ системд и-мэйл илгээх ёстой
        showMessage('forgot', `Таны нууц үг: ${user.password}`, 'success');
    } else {
        // Хэрэв хэрэглэгч олдоогүй бол алдааны мессеж харуулах
        showMessage('forgot', 'И-мэйл хаяг олдсонгүй!', 'error');
    }
}

// ============================================
// ТАВТАЙ МОРИЛ ХУУДАС ХАРУУЛАХ
// ============================================

// Амжилттай нэвтэрсний дараа тавтай морил хуудсыг харуулах функц
function showWelcomePage() {
    // Бүх формыг нуух
    const forms = document.querySelectorAll('.form-container');
    forms.forEach(form => form.classList.remove('active'));
    
    // Хэрэглэгчийн нэрийг тавтай морил хуудас дээр харуулах
    document.getElementById('userName').textContent = currentUser.name;
    
    // Хэрэглэгчийн и-мэйлийг тавтай морил хуудас дээр харуулах
    document.getElementById('userEmail').textContent = currentUser.email;
    
    // Тавтай морил хуудсыг идэвхжүүлэх (харуулах)
    document.getElementById('welcomePage').classList.add('active');
}

// ============================================
// ГАРАХ (LOGOUT) ФУНКЦ
// ============================================

// Хэрэглэгч системээс гарах функц
function handleLogout() {
    // Одоогийн хэрэглэгчийг null болгох
    currentUser = null;
    
    // sessionStorage-с хэрэглэгчийн мэдээллийг устгах
    sessionStorage.removeItem('currentUser');
    
    // Нэвтрэх хуудас руу буцах
    showForm('login');
}

// ============================================
// ТУСЛАХ ФУНКЦ (ТЕСТ ХИЙХЭД АШИГТАЙ)
// ============================================

// Бүх хэрэглэгчдийг console дээр харах функц
// Энэ функцийг browser-ийн console дээр дуудаж болно: showAllUsers()
async function showAllUsers() {
    // Серверээс бүх хэрэглэгчдийг татах
    const users = await getUsers();
    
    // Console дээр хэрэглэгчдийн жагсаалтыг хэвлэх
    console.log('Бүх хэрэглэгчид:', users);
}