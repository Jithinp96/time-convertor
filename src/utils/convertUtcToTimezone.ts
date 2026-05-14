type ConvertUtcToTimezoneParams = {
    utcDate: string | Date;
    timezone: string;
    locale?: string;
    options?: Intl.DateTimeFormatOptions;
};

export const convertUtcToTimezone = ({
    utcDate,
    timezone,
    locale = "en-US",
    options,
}: ConvertUtcToTimezoneParams): string => {
    const date = new Date(utcDate);

    if (isNaN(date.getTime())) {
        throw new Error("Invalid UTC date provided");
    }

    try {
        return new Intl.DateTimeFormat(locale, {
            timeZone: timezone,
            ...options,
        }).format(date);
    } catch {
        throw new Error("Invalid timezone provided");
    }
};