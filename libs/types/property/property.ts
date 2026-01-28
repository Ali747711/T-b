import { PropertyDifficulty, PropertyLocation, PropertyStatus, PropertyType } from '../../enums/property.enum';
import { Member } from '../member/member';

export interface MeLiked {
    memberId: string;
    likeRefId: string;
    myFavorite: boolean;
}

export interface TotalCounter {
    total: number;
}

export interface Property {
    _id: string;
    propertyType: PropertyType;
    propertyStatus: PropertyStatus;
    propertyLocation: PropertyLocation;
    propertyAddress: string;
    propertyTitle: string;
    propertyPrice: number;
    
    // --- YANGI MAYDONLAR ---
    propertyDifficulty: PropertyDifficulty;
    propertyGroupSize: number;
    propertyMinAge: number;
    
    // --- MATNLI MAYDONLAR ---
    propertyIncludes?: string;
    propertyExclude?: string;
    propertyItinerary?: string;

    propertyViews: number;
    propertyLikes: number;
    propertyComments: number;
    propertyRank: number;
    propertyImages: string[];
    propertyDesc?: string;
    
    memberId: string;
    soldAt?: Date;
    deletedAt?: Date;
    constructedAt?: Date;
    createdAt: Date;
    updatedAt: Date;
    
    /** from aggregation **/
    meLiked?: MeLiked[];
    memberData?: Member;
}

export interface Properties {
    list: Property[];
    metaCounter: TotalCounter[];
}