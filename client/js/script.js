const API_URL = "http://localhost:5000";


async function loadBooks() {

    try {

        const response =
            await fetch(`${API_URL}/books`);


        const books =
            await response.json();


        const container =
            document.getElementById(
                "book-container"
            );


        container.innerHTML = "";


        books.forEach(book => {

            const card =
                document.createElement("div");


            card.className =
                "book-card";


            card.innerHTML = `

                <div class="book-image">

                    <img
                        src="images/${book.image}"
                        alt="${book.title}"
                    >

                </div>


                <h3>
                    ${book.title}
                </h3>


                <p>

                    <strong>
                        Author:
                    </strong>

                    ${book.author}

                </p>


                <p>
                    ${book.description}
                </p>


                <p class="price">

                    ₹${book.price}

                </p>


                <a
                    href="book-details.html?id=${book.id}"
                    class="view-details-button"
                >

                    📖 View Details

                </a>

            `;


            container.appendChild(
                card
            );

        });


    } catch (error) {

        console.error(
            "Error loading books:",
            error
        );

    }

}


loadBooks();