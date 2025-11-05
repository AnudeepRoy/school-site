type HeaderDetails = {
    button: string,
    title: string,
    description: string
}

export default function SectionHeader ({button, title, description}:HeaderDetails) {
    return (
        <div className="header-section">
            <div className="header-button">
                {button}
            </div>
            <div className="header-title">
                <h2>{title}</h2>
            </div>
            <div className="header-description">
                <p>{description}</p>
            </div>
        </div>
    )
}