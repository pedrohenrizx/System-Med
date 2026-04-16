// Helper function for API calls
async function apiCall(url, method = 'GET', body = null) {
    const options = {
        method,
        headers: {
            'Content-Type': 'application/json'
        }
    };
    if (body) {
        options.body = JSON.stringify(body);
    }
    try {
        const response = await fetch(url, options);
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
        return { error: 'Network error' };
    }
}

// Check if user is authenticated
async function checkAuth() {
    const res = await apiCall('/api/me');
    if (res.user) {
        return res.user;
    }
    return null;
}

// Logout function
async function logout() {
    await apiCall('/api/logout', 'POST');
    window.location.href = '/index.html';
}

// Ensure auth for protected pages
async function requireAuth() {
    const user = await checkAuth();
    if (!user) {
        window.location.href = '/index.html';
    }
    return user;
}

// Common UI elements like Navbar can be injected here
function renderNavbar(userName) {
    const navHTML = `
        <nav class="bg-blue-600 shadow-lg">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-between h-16">
                    <div class="flex items-center">
                        <div class="flex-shrink-0 text-white font-bold text-xl">
                            System-Med
                        </div>
                        <div class="hidden md:block">
                            <div class="ml-10 flex items-baseline space-x-4">
                                <a href="/dashboard.html" class="text-white hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">Dashboard</a>
                                <a href="/medications.html" class="text-white hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">Medications</a>
                                <a href="/calendar.html" class="text-white hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">Calendar</a>
                                <a href="/reports.html" class="text-white hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">Reports</a>
                            </div>
                        </div>
                    </div>
                    <div class="hidden md:block">
                        <div class="ml-4 flex items-center md:ml-6">
                            <a href="/profile.html" class="text-white hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium mr-4">${userName}</a>
                            <button onclick="logout()" class="text-white hover:bg-blue-700 px-3 py-2 rounded-md text-sm font-medium">Logout</button>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    `;
    const navContainer = document.getElementById('navbar-container');
    if (navContainer) {
        navContainer.innerHTML = navHTML;
    }
}
