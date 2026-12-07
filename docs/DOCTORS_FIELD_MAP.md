# Doctors field map (admin ↔ public ↔ Mongo)

Public website is **review-only** this phase — fields are stored for future use; site code stays static.

| Admin (`ConsoleDoctor`) | Public (`DoctorProfile`) | Mongo |
|---|---|---|
| id | — | `_id` |
| slug | slug | slug (unique) |
| name | name | name |
| designation | — | designation |
| qualification | qualification | qualification |
| specialty | specialty | specialty |
| experienceLabel | experienceLabel | experienceLabel |
| yearsExperience | yearsExperience | yearsExperience |
| initials | initials | initials |
| imageSrc | imageSrc | imageSrc + imagePublicId + width/height |
| imageAlt | imageAlt | imageAlt |
| portraitSrc | portraitSrc | portraitSrc + portraitPublicId |
| additionalImages | — | additionalImages[] |
| shortBio | (derived from bio) | shortBio |
| bio | bio | bio |
| philosophy | philosophy | philosophy |
| focusAreas | focusAreas | focusAreas[] |
| education | education | education[] |
| clinicalExpertise | clinicalExpertise | clinicalExpertise[] |
| certifications | — | certifications[] |
| achievements | — | achievements[] |
| languages | languages | languages[] |
| memberships | — | memberships[] |
| workingDays | — | workingDays[] |
| consultationHours | — | consultationHours |
| availabilityNote | — | availabilityNote |
| isAvailable | — | isAvailable |
| isFeatured | featured | isFeatured |
| showOnHomepage | — | showOnHomepage |
| sortOrder | — | sortOrder |
| isActive | — | isActive |
| publishStatus | — | publishStatus |
| metaTitle / metaDescription / ogImageSrc | — | SEO fields |
| createdAt / updatedAt | — | timestamps |
| — | isDemonstration | not stored (site-only flag) |

## Auth

All `/api/doctors/*` admin routes require `authenticateAdmin` + `authorizeRoles("super_admin","admin")`.