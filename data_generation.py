import pandas as pd
import numpy as np
import random

# Set seed for reproducibility
np.random.seed(42)

num_employees = 50
departments = ['Engineering', 'Sales', 'Marketing', 'Operations', 'Finance']

data = {
    'Employee_ID': [f'EMP-{str(i).zfill(3)}' for i in range(1, num_employees + 1)],
    'Department': [random.choice(departments) for _ in range(num_employees)],
    'Tenure_Years': np.round(np.random.uniform(0.5, 10.0), 1),
    'Hours_Worked_Per_Week': np.random.randint(35, 65, num_employees),
    'Satisfaction_Score': np.random.randint(1, 10, num_employees), # 1-10 scale
    'Last_Promotion_Years': np.round(np.random.uniform(0.0, 5.0), 1),
}

df = pd.DataFrame(data)

# Simple heuristic to calculate an 'Attrition_Risk_Score' (0-100)
# High hours, low satisfaction, and long time since promotion = High Risk
df['Attrition_Risk_Score'] = (
    (df['Hours_Worked_Per_Week'] > 50).astype(int) * 30 +
    (df['Satisfaction_Score'] < 5).astype(int) * 40 +
    (df['Last_Promotion_Years'] > 3).astype(int) * 30
)

# Add a bit of random noise for realism
df['Attrition_Risk_Score'] += np.random.randint(-10, 10, num_employees)
df['Attrition_Risk_Score'] = df['Attrition_Risk_Score'].clip(10, 95) # Keep between 10-95%

df.to_csv('hr_workforce_data.csv', index=False)
print("Dataset 'hr_workforce_data.csv' generated successfully!")