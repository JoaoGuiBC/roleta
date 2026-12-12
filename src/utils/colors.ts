import { randomNumber } from './random-number'

export interface Color {
    name:
        | 'red'
        | 'sky'
        | 'amber'
        | 'purple'
        | 'green'
        | 'orange'
        | 'indigo'
        | 'lime'
        | 'pink'
        | 'teal'
    text: string
    tints: readonly string[]
}

export interface OptionColor extends Omit<Color, 'tints'> {
    tint: string
}

const COLORS = [
    {
        name: 'red',
        text: '#FFFFFF',
        tints: ['#E5484D', '#CF323C', '#B6212E', '#BE5D5B'],
    },
    {
        name: 'sky',
        text: '#FFFFFF',
        tints: ['#3E9BE8', '#2788D4', '#1676BC', '#5B91C2'],
    },
    {
        name: 'amber',
        text: '#412402',
        tints: ['#F5B50F', '#DEA305', '#C69207', '#FCC964'],
    },
    {
        name: 'purple',
        text: '#FFFFFF',
        tints: ['#8E4EC6', '#7C3BB2', '#692B9B', '#7C56A0'],
    },
    {
        name: 'green',
        text: '#FFFFFF',
        tints: ['#30A46C', '#10915B', '#027D4D', '#54936F'],
    },
    {
        name: 'orange',
        text: '#FFFFFF',
        tints: ['#F76B15', '#DD5D07', '#C24F00', '#D0784E'],
    },
    {
        name: 'indigo',
        text: '#FFFFFF',
        tints: ['#5B5BD6', '#4C48C2', '#3E37A9', '#585DA9'],
    },
    {
        name: 'lime',
        text: '#27500A',
        tints: ['#94BA2C', '#A4CF2D', '#A7C762', '#C4D99D'],
    },
    {
        name: 'pink',
        text: '#FFFFFF',
        tints: ['#E93D82', '#D32370', '#BA0D60', '#C2597C'],
    },
    {
        name: 'teal',
        text: '#FFFFFF',
        tints: ['#12A594', '#099182', '#067D70', '#02695E'],
    },
] as const satisfies readonly Color[]

interface GetRandomColorProps {
    unacceptableColors?: string[]
}

export function getRandomColor({ unacceptableColors = [] }: GetRandomColorProps): OptionColor {
    const maxIndex = COLORS.length - 1

    let randomIndex = randomNumber({ min: 0, max: maxIndex })

    while (unacceptableColors.some((unColor) => unColor === COLORS[randomIndex]!.name)) {
        randomIndex = randomNumber({ min: 0, max: maxIndex })
    }

    const maxTintsIndex = COLORS[randomIndex]!.tints.length - 1
    const tintIndex = randomNumber({ min: 0, max: maxTintsIndex })

    const selectedColor = COLORS[randomIndex]!

    return {
        ...selectedColor,
        tint: selectedColor.tints[tintIndex]!,
    }
}

interface GetWinnerTintProps {
    colorName: string
}

export function getWinnerTint({ colorName }: GetWinnerTintProps) {
    return COLORS.find((color) => color.name === colorName)
}
