# ⚡ RLS Policy Fix - 2 Minutes

## Error
```
❌ StorageApiError: new row violates row-level security policy
```

## Solution (2 min)

### **Step 1: Storage Policies** (30 sec)
```
Go: https://app.supabase.com → Storage → Policies
```

### **Step 2: Create Policy 1** (30 sec)
```
Click: [+ New policy]

Fill:
- Bucket: products
- Operation: INSERT
- Target roles: ☑ anon  ☑ authenticated
- Expression: TRUE

Click: Create policy ✓
```

### **Step 3: Create Policy 2** (30 sec)
```
[+ New policy]

Fill:
- Bucket: products
- Operation: SELECT
- Target roles: ☑ anon
- Expression: TRUE

Click: Create policy ✓
```

### **Step 4: Create Policy 3** (30 sec)
```
[+ New policy]

Fill:
- Bucket: headers
- Operation: INSERT
- Target roles: ☑ anon  ☑ authenticated
- Expression: TRUE

Click: Create policy ✓
```

### **Step 5: Create Policy 4** (30 sec)
```
[+ New policy]

Fill:
- Bucket: headers
- Operation: SELECT
- Target roles: ☑ anon
- Expression: TRUE

Click: Create policy ✓
```

### **Step 6: Test** (30 sec)
```
Browser: http://localhost:3000/admin/upload-image
Upload PNG/JPG
Should work! ✅
```

---

## ✅ Checklist

```
- [ ] Opened Supabase Storage Policies
- [ ] Created products INSERT policy
- [ ] Created products SELECT policy
- [ ] Created headers INSERT policy
- [ ] Created headers SELECT policy
- [ ] Refreshed browser
- [ ] Tested upload
- [ ] No more RLS error! ✅
```

---

## What This Does

```
INSERT policy: Allows file uploads
SELECT policy: Allows file downloads (viewing)

Made public (anon): Anyone can use
```

---

**Done! Total time: 2 minutes ⚡**
