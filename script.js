const generateBtn = document.getElementById('generate-btn');
const nameOutput = document.getElementById('name-output');

const apiUrl = 'https://randomuser.me/api/';

async function generateRandomName() {

    nameOutput.textContent = 'Generating...';
    nameOutput.style.color = '#a0a0a0';

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();

        const firstName = data.results[0].name.first;
        const lastName = data.results[0].name.last;
        const fullName = `${firstName} ${lastName}`;

        nameOutput.textContent = fullName;
        nameOutput.style.color = '#a29bfe';

    } catch (error) {
        nameOutput.textContent = 'Error! Try again.';
        nameOutput.style.color = '#ff7675';
        console.error('Error fetching data:', error);
    }
}

generateBtn.addEventListener('click', generateRandomName);