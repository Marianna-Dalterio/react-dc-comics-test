export default function AppHeader() {
    /*creo un array di oggetti per le due colonne, all'interno di ogni oggetto nella sezione list creo un altro array di oggetti per tutti i link cliccabili */
    const menu = [
        {
            id: 1,
            title: "Il Pastificio",
            list: [
                {
                    id: 1,
                    text: "Il Pastificio",
                    link: "#"
                },
                {
                    id: 2,
                    text: "Il Pastificio",
                    link: "#"
                },
                {
                    id: 3,
                    text: "Il Pastificio",
                    link: "#"
                },
                {
                    id: 4,
                    text: "Il Pastificio",
                    link: "#"
                }
            ]
        },
        {
            id: 2,
            title: "Prodotti",
            list: [
                {
                    id: 1,
                    text: " Le classiche",
                    link: "#"
                },
                {
                    id: 2,
                    text: "Le classiche",
                    link: "#"
                },
                {
                    id: 3,
                    text: " Le classiche",
                    link: "#"
                },
                {
                    id: 4,
                    text: " Le classiche",
                    link: "#"
                }
            ]
        },

    ]
    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <div>
                        {/* prima iterazione per i menu */}
                        {menu.map(menu => (
                            // creo un div con dentro titolo della sezione e poi un altro map per la lista elementi
                            <div className="col" key={menu.id}>
                                <h3>{menu.title}</h3>
                                <ul>
                                    {
                                        menu.list.map(list_item =>
                                            <li key={list_item.id}>
                                                <a href={list_item.link}>{list_item.text}</a>
                                            </li>
                                        )
                                    }

                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>

    );
}