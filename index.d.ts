declare namespace CliPie {
    type Color = string | [number, number, number];

    interface ItemData {
        /** The item value. */
        value: number;
        /** The item label. */
        label: string;
        /** The item color (used in ansi graphs). */
        color?: Color;
        /** The item letter (used on non-ansi graphs). */
        letter?: string;
    }

    interface CircleOptions {
        aRatio?: number;
        [key: string]: any;
    }

    interface Options {
        /** If `true`, flat colors will be used (default: `true`). */
        flat?: boolean;
        /** The character to draw the pie (default: `" "`). */
        chr?: string;
        /** If `true`, ansi styles will not be used. */
        no_ansi?: boolean;
        /** If `true`, a legend is added next to the pie. */
        legend?: boolean;
        /** If `true`, the total is added to the legend. */
        display_total?: boolean;
        /** The label for the total (default: `Total`). */
        total_label?: string;
        /** The options passed to the `cli-circle` module. */
        circle_opts?: CircleOptions;
        /** The characters used as item letters. */
        chars?: string[];
    }

    class Item {
        constructor(obj: ItemData);
        value: number;
        label: string;
        color: Color | undefined;
        percent: number | null;
        angle: number | null;
        letter: string;
    }
}

declare class CliPie {
    /**
     * Creates a new instance of `CliPie`.
     *
     * @param r The radius value.
     * @param data An array of items.
     * @param options The pie options.
     */
    constructor(r: number, data?: CliPie.ItemData[], options?: CliPie.Options);

    data: CliPie.Item[];
    radius: number;
    total: number;
    colors: { [rgb: string]: [number, number, number] };
    cChar: number;
    options: CliPie.Options;

    /** Adds a new item in the cli pie. */
    add(item: CliPie.ItemData): this;

    /** Adds foreground or/and background color(s) to the provided text. */
    textColor(text: string, color?: CliPie.Color, fg?: boolean, bg?: boolean): string;

    /** Generates an unique color. */
    uniqueColor(cColor?: CliPie.Color): CliPie.Color;

    /** Stringifies the pie. */
    toString(): string;
}

export = CliPie;
