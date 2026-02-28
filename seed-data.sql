-- Insert sample users for testing
INSERT INTO users (name, email, phone, password, role) VALUES 
('John Customer', 'customer@test.com', '+1234567890', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'customer'),
('Maria Kitchen', 'kitchen@test.com', '+1234567891', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'kitchen'),
('David Delivery', 'delivery@test.com', '+1234567892', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'delivery'),
('Admin User', 'admin@test.com', '+1234567893', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Insert sample kitchen
INSERT INTO kitchens (name, address, owner_id, status, phone, email, description, cuisine_type) 
SELECT 'Healthy Bites Kitchen', '123 Food Street, New York, NY 10001', u.id, 'active', '+1234567894', 'kitchen@healthybites.com', 'Fresh and healthy meals', 'American'
FROM users u WHERE u.email = 'kitchen@test.com'
ON CONFLICT DO NOTHING;

-- Insert sample meals
INSERT INTO meals (kitchen_id, name, description, price, category, preparation_time, is_veg, is_spicy, is_available, nutritional_info, ingredients, allergens, tags)
SELECT k.id, 'Grilled Chicken Bowl', 'High-protein bowl with quinoa and roasted vegetables', 14.99, 'Bowls', 25, false, false, true, 
       '{"calories": 450, "protein": 35, "carbs": 40, "fat": 12, "fiber": 8}',
       ARRAY['Chicken breast', 'Quinoa', 'Broccoli', 'Sweet potato', 'Olive oil'],
       ARRAY[]::text[],
       ARRAY['High Protein', 'Gluten-Free']
FROM kitchens k WHERE k.name = 'Healthy Bites Kitchen'
ON CONFLICT DO NOTHING;
