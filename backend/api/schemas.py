import re
from typing import Optional
from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator

PHONE_DIGITS_MIN = 7
PHONE_DIGITS_MAX = 15
ALLOWED_CONTACT_STATUSES = {"new", "in_review", "resolved"}


def _clean_text(value: str) -> str:
    # Strip ASCII control characters (except newline/tab) and collapse outer whitespace
    cleaned = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]", "", value)
    return cleaned.strip()


def _validate_phone(phone: str) -> str:
    cleaned = _clean_text(phone)
    digits = re.sub(r"\D", "", cleaned)
    if not (PHONE_DIGITS_MIN <= len(digits) <= PHONE_DIGITS_MAX):
        raise ValueError("Phone number must contain between 7 and 15 digits.")
    return cleaned


class ContactCreateSchema(BaseModel):
    model_config = ConfigDict(extra="ignore")

    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(min_length=7, max_length=25)
    subject: str = Field(default="", max_length=200)
    message: str = Field(min_length=5, max_length=2000)

    @field_validator("name", "subject", "message", mode="before")
    @classmethod
    def clean_strings(cls, v):
        if v is None:
            return ""
        return _clean_text(str(v))

    @field_validator("phone", mode="before")
    @classmethod
    def check_phone(cls, v):
        return _validate_phone(str(v or ""))


class ContactStatusSchema(BaseModel):
    model_config = ConfigDict(extra="ignore")

    status: str

    @field_validator("status")
    @classmethod
    def check_status(cls, v):
        val = str(v).strip().lower()
        if val not in ALLOWED_CONTACT_STATUSES:
            raise ValueError("Invalid contact status.")
        return val


class ApplicationFormSchema(BaseModel):
    model_config = ConfigDict(extra="ignore")

    job_title: str = Field(min_length=2, max_length=150)
    job_code: str = Field(min_length=1, max_length=32)
    full_name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    phone: str = Field(min_length=7, max_length=25)
    experience_years: Optional[float] = Field(default=None, ge=0, le=60)
    current_location: str = Field(default="", max_length=120)
    message: str = Field(default="", max_length=1500)

    @field_validator("job_title", "job_code", "full_name", "current_location", "message", mode="before")
    @classmethod
    def clean_fields(cls, v):
        if v is None:
            return ""
        return _clean_text(str(v))

    @field_validator("experience_years", mode="before")
    @classmethod
    def empty_exp_to_none(cls, v):
        if v is None or str(v).strip() == "":
            return None
        return v

    @field_validator("phone", mode="before")
    @classmethod
    def check_phone(cls, v):
        return _validate_phone(str(v or ""))


class ReviewCreateSchema(BaseModel):
    model_config = ConfigDict(extra="ignore")

    author_name: str = Field(min_length=2, max_length=100)
    company_role: str = Field(default="", max_length=120)
    service_used: str = Field(default="General Services", max_length=100)
    rating: int = Field(ge=1, le=5)
    comment: str = Field(min_length=8, max_length=1200)

    @field_validator("author_name", "company_role", "service_used", "comment", mode="before")
    @classmethod
    def clean_fields(cls, v):
        if v is None:
            return ""
        return _clean_text(str(v))


class ReviewModerationSchema(BaseModel):
    model_config = ConfigDict(extra="ignore")

    is_approved: bool


class RegisterSchema(BaseModel):
    model_config = ConfigDict(extra="ignore")

    username: str = Field(min_length=3, max_length=60, pattern=r"^[a-zA-Z0-9_.-]+$")
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    first_name: str = Field(default="", max_length=60)
    last_name: str = Field(default="", max_length=60)

    @field_validator("username", "first_name", "last_name", mode="before")
    @classmethod
    def clean_fields(cls, v):
        if v is None:
            return ""
        return _clean_text(str(v))


class LoginSchema(BaseModel):
    model_config = ConfigDict(extra="ignore")

    username: str = Field(min_length=1, max_length=150)
    password: str = Field(min_length=1, max_length=128)


class UserAccessUpdateSchema(BaseModel):
    model_config = ConfigDict(extra="ignore")

    is_staff: Optional[bool] = None
    is_active: Optional[bool] = None

    @field_validator("is_staff", "is_active")
    @classmethod
    def keep_bool(cls, v):
        return v

    def model_post_init(self, __context) -> None:
        if self.is_staff is None and self.is_active is None:
            raise ValueError("Specify at least one access field (is_staff or is_active).")
