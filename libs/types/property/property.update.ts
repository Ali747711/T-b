import { PropertyDifficulty, PropertyLocation, PropertyStatus, PropertyType } from '../../enums/property.enum';

export interface PropertyUpdate {
    _id: string;
    propertyType?: PropertyType;
    propertyStatus?: PropertyStatus;
    propertyLocation?: PropertyLocation;
    propertyAddress?: string;
    propertyTitle?: string;
    propertyPrice?: number;
    propertyDifficulty?: PropertyDifficulty;
    propertyGroupSize?: number;
    propertyMinAge?: number;
	propertyImages?: string[];
    propertyDesc?: string;
    propertyIncludes?: string;
    propertyExclude?: string;
    propertyItinerary?: string;

    soldAt?: Date;
    deletedAt?: Date;
    constructedAt?: Date;
}