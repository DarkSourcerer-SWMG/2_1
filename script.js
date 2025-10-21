(function () {
  const example = document.getElementById('example')
  const cw1 = document.getElementById('cw1')
  const cw2 = document.getElementById('cw2')
  const cw3 = document.getElementById('cw3')
  const answer = document.getElementById('answer')

  example.addEventListener("click", function () {
    answer.innerHTML = 'Loading...';
    setTimeout(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((posts) => {
        let html = "<ul>";
        posts.forEach((post) => {
          html += `<li><strong>${post.title}</strong><br>${post.body}</li>`;
        });
        html += "</ul>";
        answer.innerHTML = html;
      })
      .catch((error) => {
        answer.innerHTML = "Błąd podczas pobierania danych.";
        console.error(error);
      });
      }, 1500);
  });

  cw1.addEventListener("click", function () {
      fetch('https://jsonplaceholder.typicode.com/posts/1')
        .then(response => response.json())
        .then(post => {
          const html = `
            <ul>
              <li><strong>${post.title}</strong><br>${post.body}</li>
            </ul>`;
          answer.innerHTML = html;
        })
        .catch(error => {
          answer.innerHTML = 'Błąd podczas pobierania posta.';
          console.error(error);
        });
  });

  cw2.addEventListener("click", function () {
    //TODO
  });

  cw3.addEventListener("click", function () {
    //TODO
  });

})();
