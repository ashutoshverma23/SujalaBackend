import { pgTable, uuid, text, varchar, timestamp, date, integer, doublePrecision, boolean, jsonb } from "drizzle-orm/pg-core";

// --- USER & AUTH ---

export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 256 }).notNull(),
  mobile: varchar('mobile', { length: 20 }).unique().notNull(),       // Required for login
  password: varchar('password', { length: 256 }).notNull(),           // password_hash
  email: varchar('email', { length: 256 }).unique(),                  // Optional email
  role: varchar('role', { length: 50 }).notNull(),                    // ADMIN, DEALER, STAFF, ORGANIZATION
  status: varchar('status', { length: 50 }).default('PENDING'),       // PENDING, APPROVED, REJECTED
  profilePhotoUrl: text('profile_photo_url'),
  geotagLat: doublePrecision('geotag_lat'),
  geotagLng: doublePrecision('geotag_lng'),
  geotagTimestamp: timestamp('geotag_timestamp'),
  createdBy: uuid('created_by'),                                      // admin_id (nullable, no FK to avoid cycles)
  createdAt: timestamp('created_at').defaultNow(),
});

export const kyc = pgTable('kyc', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull().unique(), // One-to-one relationship
  dealerId: varchar('dealer_id', { length: 50 }).unique(),

  // Personal / Firm Details
  firmName: varchar('firm_name', { length: 256 }),
  whatsappNo: varchar('whatsapp_no', { length: 20 }),
  lat: varchar('lat', { length: 50 }),
  lng: varchar('lng', { length: 50 }),
  address: text('address'),
  pincode: varchar('pincode', { length: 10 }),
  state: varchar('state', { length: 100 }),
  district: varchar('district', { length: 100 }),
  taluka: varchar('taluka', { length: 100 }),
  city: varchar('city', { length: 100 }),
  firmType: varchar('firm_type', { length: 100 }),
  godownAddress: text('godown_address'),
  godownPincode: varchar('godown_pincode', { length: 10 }),
  
  // Existing fields
  aadhar: varchar('aadhar', { length: 20 }),
  pan: varchar('pan', { length: 20 }),
  dob: date('dob'),
  gstin: varchar('gstin', { length: 50 }),
  
  // Bank Details
  bankDetails: text('bank_details'), // Legacy JSON field, keeping for fallback
  bankHolderName: varchar('bank_holder_name', { length: 256 }),
  bankName: varchar('bank_name', { length: 256 }),
  bankBranch: varchar('bank_branch', { length: 256 }),
  bankAccountNo: varchar('bank_account_no', { length: 100 }),
  bankCity: varchar('bank_city', { length: 100 }),
  bankIfsc: varchar('bank_ifsc', { length: 50 }),
  bankAccountType: varchar('bank_account_type', { length: 50 }),

  createdAt: timestamp('created_at').defaultNow(),
});

// --- FIELD DATA (Stores, Farmers) ---

export const stores = pgTable('stores', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 256 }).notNull(),
  ownerName: varchar('owner_name', { length: 256 }).notNull(),
  location: varchar('location', { length: 256 }).notNull(),
  contact: varchar('contact', { length: 256 }).notNull(),
  type: varchar('type', { length: 100 }),
  district: varchar('district', { length: 100 }),
  state: varchar('state', { length: 100 }),
  geotagPhotoUrl: text('geotag_photo_url'),
  geotagLat: doublePrecision('geotag_lat'),
  geotagLng: doublePrecision('geotag_lng'),
  geotagTimestamp: timestamp('geotag_timestamp'),
  geotagAddress: text('geotag_address'),
  remark: text('remark'),
  contributorId: uuid('contributor_id').references(() => users.id),
  status: varchar('status', { length: 50 }).default('Active'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const storeVisits = pgTable('store_visits', {
  id: uuid('id').primaryKey().defaultRandom(),
  storeId: uuid('store_id').references(() => stores.id, { onDelete: 'cascade' }).notNull(),
  visitorId: uuid('visitor_id').references(() => users.id).notNull(),
  visitDate: timestamp('visit_date').defaultNow().notNull(),
  notes: text('notes').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const farmers = pgTable('farmers', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 256 }).notNull(),
  location: varchar('location', { length: 256 }).notNull(),
  crops: text('crops').array(),
  landSize: varchar('land_size', { length: 100 }),
  contact: varchar('contact', { length: 20 }).notNull(),
  dob: date('dob'),
  geotagPhotoUrl: text('geotag_photo_url'),
  geotagLat: doublePrecision('geotag_lat'),
  geotagLng: doublePrecision('geotag_lng'),
  geotagTimestamp: timestamp('geotag_timestamp'),
  geotagAddress: text('geotag_address'),
  remark: text('remark'),
  contributorId: uuid('contributor_id').references(() => users.id),
  createdAt: timestamp('created_at').defaultNow(),
});

// --- PRODUCT CATALOGUE ---

export const products = pgTable('products', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 256 }).notNull(),                   // e.g., "Mulch Film"
  category: varchar('category', { length: 100 }),
  gstRate: doublePrecision('gst_rate'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const productVariants = pgTable('product_variants', {
  id: uuid('id').primaryKey().defaultRandom(),
  productId: uuid('product_id').references(() => products.id).notNull(),
  name: varchar('name', { length: 256 }).notNull(),                   // e.g., "Silver Black 30 Micron"
});

export const widths = pgTable('widths', {
  id: uuid('id').primaryKey().defaultRandom(),
  valueMm: integer('value_mm').notNull(),                             // e.g., 915
  label: varchar('label', { length: 100 }).notNull(),                // e.g., "915MM / 3 Feet"
});

export const lengths = pgTable('lengths', {
  id: uuid('id').primaryKey().defaultRandom(),
  valueM: integer('value_m').notNull(),                              // e.g., 300, 365, 400
  label: varchar('label', { length: 100 }),                         // e.g., "300 Mtr"
});

export const types = pgTable('types', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).notNull(),                  // e.g., "PLAIN", "HOLE PUNCH"
});

export const prices = pgTable('prices', {
  id: uuid('id').primaryKey().defaultRandom(),
  variantId: uuid('variant_id').references(() => productVariants.id).notNull(),
  widthId: uuid('width_id').references(() => widths.id).notNull(),
  lengthId: uuid('length_id').references(() => lengths.id).notNull(),
  typeId: uuid('type_id').references(() => types.id).notNull(),
  price: integer('price').notNull(),                                 // Store as integer (INR), e.g. 720
  effectiveDate: timestamp('effective_date').defaultNow(),
});

// --- ORDERS ---

export const orders = pgTable('orders', {
  id: uuid('id').primaryKey().defaultRandom(),
  dealerId: uuid('dealer_id').references(() => users.id).notNull(),
  contributorId: uuid('contributor_id').references(() => users.id).notNull(),
  orderDate: timestamp('order_date').defaultNow(),
  status: varchar('status', { length: 50 }).default('Pending'),          // Pending, Processing, Dispatched, Delivered, Cancelled
  paymentStatus: varchar('payment_status', { length: 50 }).default('Pending'), // Pending, Paid (Waiting Approval), Approved, Rejected
  paymentReference: varchar('payment_reference', { length: 100 }),       // UTR / transaction ID
  paymentTerms: varchar('payment_terms', { length: 255 }),                 // e.g. Payment on delivery, advance payment
  subtotalAmount: doublePrecision('subtotal_amount'),                              // Pre-discount, pre-tax total (if needed)
  discountAmount: doublePrecision('discount_amount').default(0),
  taxAmount: doublePrecision('tax_amount').default(0),
  totalAmount: doublePrecision('total_amount'),
  appliedDiscounts: jsonb('applied_discounts'),
  remark: text('remark'),
});

export const orderItems = pgTable('order_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  orderId: uuid('order_id').references(() => orders.id).notNull(),
  priceId: uuid('price_id').references(() => prices.id).notNull(),        // Specific product config + price
  quantity: integer('quantity').notNull(),
  unitPriceAtTime: integer('unit_price_at_time').notNull(),               // Snapshot at order time
});

// --- CART ---

export const cartItems = pgTable('cart_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  priceId: uuid('price_id').references(() => prices.id).notNull(),
  quantity: integer('quantity').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

// --- NOTIFICATIONS ---

export const notifications = pgTable('notifications', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id).notNull(),
  title: varchar('title', { length: 256 }).notNull(),
  message: text('message').notNull(),
  isRead: varchar('is_read', { length: 10 }).default('false'),
  createdAt: timestamp('created_at').defaultNow(),
});

// --- DISCOUNTS ---

export const discounts = pgTable('discounts', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 256 }).notNull(),
  percentage: doublePrecision('percentage').notNull(),
  conditionType: varchar('condition_type', { length: 100 }), // min_amount, manual_selection
  conditionValue: integer('condition_value'),                // min_amount value
  sequence: integer('sequence').notNull().default(0),        // Order of applying
  state: varchar('state', { length: 100 }),                  // targeted state (optional, null = all)
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow(),
});

// --- PRICE LISTS ---

export const priceLists = pgTable('price_lists', {
  id: uuid('id').primaryKey().defaultRandom(),
  title: varchar('title', { length: 256 }).notNull(),
  pdfUrl: text('pdf_url').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});
