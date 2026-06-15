# HR Microservices

Spring Boot + Mikroservis mimarisiyle geliştirilmiş İK yönetim sistemi.

## Mimari

```
                        ┌─────────────────┐
                        │   API Gateway   │ :8080
                        │ (JWT Auth + LB) │
                        └────────┬────────┘
                                 │
              ┌──────────────────┼──────────────────┐
              │                  │                  │
   ┌──────────▼──────┐ ┌────────▼───────┐ ┌───────▼────────┐
   │ employee-service│ │ leave-service  │ │payroll-service │
   │     :8081       │ │    :8082       │ │    :8083       │
   └──────────┬──────┘ └────────┬───────┘ └───────┬────────┘
              │                  │                  │
   ┌──────────▼──────┐ ┌────────▼───────┐ ┌───────▼────────┐
   │  PostgreSQL      │ │  PostgreSQL    │ │  PostgreSQL    │
   │  employee_db     │ │  leave_db      │ │  payroll_db    │
   └─────────────────┘ └────────────────┘ └────────────────┘
                                 │
                    ┌────────────▼────────────┐
                    │   Eureka Discovery      │ :8761
                    └─────────────────────────┘
```

## Servisler

| Servis | Port | Açıklama |
|--------|------|----------|
| discovery-service | 8761 | Eureka Service Registry |
| api-gateway | 8080 | JWT doğrulama + yük dengeleme |
| employee-service | 8081 | Çalışan CRUD + JWT üretimi |
| leave-service | 8082 | İzin talep/onay yönetimi |
| payroll-service | 8083 | Maaş hesaplama ve ödeme |

## Hızlı Başlangıç

### Gereksinimler
- Docker & Docker Compose
- Java 17+ (local çalıştırma için)
- Maven 3.8+

### Docker ile çalıştır (önerilen)

```bash
git clone https://github.com/YusufCemSen1/hr-microservices.git
cd hr-microservices
docker-compose up --build
```

Tüm servisler ayağa kalktıktan sonra:
- Eureka Dashboard: http://localhost:8761
- API Gateway: http://localhost:8080

### Yerel çalıştırma

Her servisi ayrı terminalde çalıştır (sırayla):

```bash
# 1. Discovery Service
cd discovery-service && mvn spring-boot:run

# 2. API Gateway
cd api-gateway && mvn spring-boot:run

# 3. Diğer servisler (herhangi sırayla)
cd employee-service && mvn spring-boot:run
cd leave-service && mvn spring-boot:run
cd payroll-service && mvn spring-boot:run
```

## API Kullanımı

### 1. Kayıt & Giriş

```bash
# Çalışan kaydı (ilk çalıştırmada auth gerekmez)
POST http://localhost:8080/api/employees/auth/register
Content-Type: application/json

{
  "firstName": "Yusuf",
  "lastName": "Şen",
  "email": "yusuf@hr.com",
  "password": "password123",
  "department": "Engineering",
  "position": "Senior Developer",
  "salary": 75000.00,
  "hireDate": "2023-06-01",
  "role": "ROLE_ADMIN"
}

# Giriş
POST http://localhost:8080/api/employees/auth/login
Content-Type: application/json

{
  "email": "yusuf@hr.com",
  "password": "password123"
}
# Response: { "token": "eyJ..." }
```

### 2. Çalışan İşlemleri

```bash
# Tüm çalışanlar
GET http://localhost:8080/api/employees
Authorization: Bearer <token>

# Belirli çalışan
GET http://localhost:8080/api/employees/1
Authorization: Bearer <token>

# Departmana göre filtrele
GET http://localhost:8080/api/employees/department/Engineering
Authorization: Bearer <token>

# Güncelle
PUT http://localhost:8080/api/employees/1
Authorization: Bearer <token>
Content-Type: application/json

{
  "salary": 80000.00,
  "position": "Lead Developer"
}
```

### 3. İzin İşlemleri

```bash
# İzin talebi oluştur
POST http://localhost:8080/api/leaves
Authorization: Bearer <token>
Content-Type: application/json

{
  "employeeId": 1,
  "leaveType": "ANNUAL",
  "startDate": "2026-07-01",
  "endDate": "2026-07-05",
  "reason": "Yıllık izin"
}

# Bekleyen talepler
GET http://localhost:8080/api/leaves/pending
Authorization: Bearer <token>

# Talep onayla/reddet
PUT http://localhost:8080/api/leaves/1/process
Authorization: Bearer <token>
Content-Type: application/json

{
  "status": "APPROVED",
  "approvedBy": 1
}
```

### 4. Bordro İşlemleri

```bash
# Bordro oluştur
POST http://localhost:8080/api/payrolls
Authorization: Bearer <token>
Content-Type: application/json

{
  "employeeId": 1,
  "year": 2026,
  "month": 6,
  "baseSalary": 75000.00,
  "bonus": 5000.00,
  "deductions": 8000.00
}

# Onayla
PUT http://localhost:8080/api/payrolls/1/approve
Authorization: Bearer <token>

# Ödendi olarak işaretle
PUT http://localhost:8080/api/payrolls/1/pay
Authorization: Bearer <token>

# Döneme göre listele
GET http://localhost:8080/api/payrolls/period?year=2026&month=6
Authorization: Bearer <token>
```

## Leave Types

| Tip | Açıklama |
|-----|----------|
| ANNUAL | Yıllık izin |
| SICK | Hastalık izni |
| MATERNITY | Doğum izni |
| PATERNITY | Babalık izni |
| UNPAID | Ücretsiz izin |
| OTHER | Diğer |

## Roller ve Yetkiler

| Rol | Yetkiler |
|-----|----------|
| ROLE_ADMIN | Tüm işlemler |
| ROLE_HR | Çalışan okuma/yazma, izin onay, bordro |
| ROLE_EMPLOYEE | Sadece okuma |

## Teknoloji Yığını

- **Java 17**
- **Spring Boot 3.2**
- **Spring Cloud 2023** (Gateway, Eureka)
- **Spring Security + JWT**
- **Spring Data JPA**
- **PostgreSQL**
- **Docker & Docker Compose**
- **Lombok**
- **Maven**
