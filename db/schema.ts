export const schemaSql = `
CREATE TABLE IF NOT EXISTS Categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('Expense', 'Income'))
);

CREATE TABLE IF NOT EXISTS Transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category_id INTEGER,
  amount REAL NOT NULL,
  date INTEGER NOT NULL,
  description TEXT,
  type TEXT NOT NULL CHECK (type IN ('Expense', 'Income')),
  FOREIGN KEY (category_id) REFERENCES Categories (id)
);

INSERT INTO Categories (name, type) VALUES ('Electronics', 'Expense');
INSERT INTO Categories (name, type) VALUES ('Dining Out', 'Expense');
INSERT INTO Categories (name, type) VALUES ('Breakfast Supplies', 'Expense');
INSERT INTO Categories (name, type) VALUES ('Household Items', 'Expense');
INSERT INTO Categories (name, type) VALUES ('Christmas Gifts', 'Expense');
INSERT INTO Categories (name, type) VALUES ('New Year Party Supplies', 'Expense');
INSERT INTO Categories (name, type) VALUES ('Thanksgiving Groceries', 'Expense');
INSERT INTO Categories (name, type) VALUES ('Bonus', 'Income');
INSERT INTO Categories (name, type) VALUES ('Consulting Work', 'Income');
INSERT INTO Categories (name, type) VALUES ('Part-time Job', 'Income');
INSERT INTO Categories (name, type) VALUES ('Online Sales', 'Income');
INSERT INTO Categories (name, type) VALUES ('Freelance Writing', 'Income');
INSERT INTO Categories (name, type) VALUES ('End of Year Bonus', 'Income');
INSERT INTO Categories (name, type) VALUES ('Thanksgiving Freelance', 'Income');

INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (1, 100.50, 1709814000, 'Weekly groceries', 'Expense');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (1, 75.25, 1709900400, 'More groceries', 'Expense');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (2, 1200, 1707740400, 'Monthly rent', 'Expense');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (1, 45.99, 1710082800, 'Snacks and drinks', 'Expense');

INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (1, 60.99, 1707154800, 'Breakfast Supplies', 'Expense');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (1, 150.09, 1707241200, 'Household items', 'Expense');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (2, 50.09, 1707327600, 'Utilities bill', 'Expense');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (2, 210.09, 1707414000, 'Electronics', 'Expense');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (1, 150.09, 1707500400, 'Dining out', 'Expense');

INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (1, 90.24, 1704562800, 'Christmas Gifts', 'Expense');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (1, 120.24, 1704649200, 'New Year Party Supplies', 'Expense');

INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (1, 850.17, 1701970800, 'Thanksgiving Groceries', 'Expense');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (1, 900.38, 1702057200, 'Rent November', 'Expense');

INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (3, 350.38, 1709914800, 'Monthly Salary', 'Income');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (4, 502.01, 1701000120, 'Freelance Project', 'Income');

INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (3, 320.03, 1707266800, 'Bonus', 'Income');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (4, 450, 1707353200, 'Consulting Work', 'Income');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (3, 280, 1707439600, 'Part-time Job', 'Income');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (4, 600, 1707526000, 'Online sales', 'Income');
INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (3, 150, 1707612400, 'Freelance writing', 'Income');

INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (3, 373, 1704675600, 'End of Year Bonus', 'Income');

INSERT INTO Transactions (category_id, amount, date, description, type) VALUES (4, 747, 1702083600, 'Thanksgiving Freelance', 'Income');
`;