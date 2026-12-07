// Check whether the user has a login token
const token = localStorage.getItem('token');

if (!token) {
    window.location.replace('auth.html');
} else {
    // Verify the token with the backend
    verifyLogin();
}

async function verifyLogin() {
    try {
        const response = await fetch(
            'http://localhost:5000/api/dashboard',
            {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
        );

        if (!response.ok) {
            localStorage.removeItem('token');
            localStorage.removeItem('user');

            window.location.replace('auth.html');
            return;
        }

        const data = await response.json();

        console.log(data.message);

    } catch (error) {
        console.error('Authentication check failed:', error);

      
        document.body.style.display = 'none';
        alert('Cannot verify your login. Please try again.');
    }
}