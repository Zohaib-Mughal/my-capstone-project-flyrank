const testTailorRoute = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/resume/tailor', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        userId: '6a95ad4586a7427de296949a', // Your seeded User ID
        companyName: 'TechNova Solutions',
        roleTitle: 'Junior Full-Stack Developer',
        rawDescription: `
          We are looking for a Junior Full-Stack Developer to join our team. 
          The ideal candidate should have hands-on experience building responsive web applications using React and Tailwind CSS. 
          On the backend, you will be working with Node.js, Express, and MongoDB to build scalable RESTful APIs. 
          Experience with real-time features (like Socket.io) and deployment platforms like Vercel is a big plus.
        `
      })
    });

    const data = await response.json();
    
    // Pretty-print the AI's response
    console.log(JSON.stringify(data, null, 2));

  } catch (error) {
    console.error('Test failed:', error);
  }
};

testTailorRoute();