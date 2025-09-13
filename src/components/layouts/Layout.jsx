export default function Layout(props) {
    console.log(props)
    const { children } = props
    return (
        <>
            <header>
                <h1 className="text-gradient">LX50</h1>
            </header>

            <main>
                {children}
            </main>
            <footer>
                <small>Created By</small>
                <a target="_blank" href="https://github.com/abhiram0811">
                    <img src="https://avatars.githubusercontent.com/u/93903261?v=4" alt="pfp" />
                    <p>@abhiram0811</p>
                    <i className="fa-brands fa-github"></i>
                </a>

            </footer>
        </>
    )
}