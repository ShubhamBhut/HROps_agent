export interface EmployeeData {
    id: string;
    department: string;
    hoursWorked: number;
    satisfactionScore: number;
    lastPromotion: string;
    attritionRisk: number; // calculated 0-100
}

export interface PolicyState {
    handbookText: string;
}
