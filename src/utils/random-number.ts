interface props {
    min: number
    max: number
}

export function randomNumber({ min, max }: props) {
    return Math.floor(Math.random() * (max - min + 1)) + min
}
