import { PropertyDifficulty, PropertyLocation, PropertyStatus, PropertyType } from '../../enums/property.enum';
import { Direction } from '../../enums/common.enum';

export interface PropertyInput {
    propertyType: PropertyType;
    propertyLocation: PropertyLocation;
    propertyDifficulty: PropertyDifficulty;
    propertyAddress: string;
    propertyTitle: string;
    propertyPrice: number;
    propertyMinAge: number;
    propertyGroupSize: number;
    propertyImages: string[];
    propertyDesc?: string;
    memberId?: string;
    constructedAt?: Date;
    
    // --- YANGI MAYDONLAR ---
    propertyIncludes?: string; // Backend bilan bir xil (plural)
    propertyExclude?: string;
    propertyItinerary?: string;
}

interface PISearch {
    memberId?: string;
    locationList?: PropertyLocation[];
    typeList?: PropertyType[];
    
    // Backendda options string[] (massiv) qabul qiladi
    options?: string[];
    


    pricesRange?: Range;
    periodsRange?: PeriodsRange;
    text?: string;
}

export interface PropertiesInquiry {
    page: number;
    limit: number;
    sort?: string;
    direction?: Direction;
    search: PISearch;
}

interface APISearch {
    propertyStatus?: PropertyStatus;
}

export interface AgentPropertiesInquiry {
    page: number;
    limit: number;
    sort?: string;
    direction?: Direction;
    search: APISearch;
}

interface ALPISearch {
    propertyStatus?: PropertyStatus;
    propertyLocationList?: PropertyLocation[];
}

export interface AllPropertiesInquiry {
    page: number;
    limit: number;
    sort?: string;
    direction?: Direction;
    search: ALPISearch;
}

interface Range {
    start: number;
    end: number;
}

interface PeriodsRange {
    start: Date | number;
    end: Date | number;
}